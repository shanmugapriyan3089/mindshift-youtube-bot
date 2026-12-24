"""
Cross-post story Shorts to Instagram Reels, after they go public on YouTube.

  python prototype/post_instagram.py --check    # verify the Instagram token + account
  python prototype/post_instagram.py            # post the next Short whose YouTube publish time has passed

Video source: the GitHub Release "short-<slug>" asset (<slug>.mp4) created by the story_shorts workflow.
Writes prototype/sketch_<slug>/instagram.json after a successful post. Posts at most one Reel per run.
Env: INSTAGRAM_ACCOUNT_ID, INSTAGRAM_ACCESS_TOKEN (Instagram Graph API via a Facebook Page), GITHUB_REPOSITORY.
"""
import os, sys, json, glob, time, datetime as dt
import requests

GRAPH = "https://graph.facebook.com/v21.0"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPO = os.environ.get("GITHUB_REPOSITORY", "shanmugapriyan3089/mindshift-youtube-bot")
IG_ID = os.environ.get("INSTAGRAM_ACCOUNT_ID", "").strip()
TOKEN = os.environ.get("INSTAGRAM_ACCESS_TOKEN", "").strip()
TAGS = "#psychology #psychologyfacts #socialpsychology #humanbehavior #mindset #education #reels"


def graph(method, path, **params):
    params["access_token"] = TOKEN
    r = requests.request(method, f"{GRAPH}/{path}", params=params if method == "GET" else None,
                         data=params if method != "GET" else None, timeout=60)
    j = r.json()
    if "error" in j:
        raise RuntimeError(f"{j['error'].get('type')}: {j['error'].get('message')}")
    return j


def check():
    if not IG_ID or not TOKEN:
        sys.exit("INSTAGRAM_ACCOUNT_ID / INSTAGRAM_ACCESS_TOKEN not set")
    try:
        me = graph("GET", IG_ID, fields="username,media_count")
        print(f"INSTAGRAM OK - @{me.get('username')} ({me.get('media_count')} posts)")
    except Exception as e:
        sys.exit(f"INSTAGRAM TOKEN NOT WORKING - {e}")


def caption(piece):
    story = json.load(open(os.path.join(piece, "story.json"), encoding="utf-8"))
    yt = story["youtube"]
    title = yt["title"].replace("#Shorts", "").replace("(Full Story)", "").strip()
    hook = yt["description"].split("\n\n")[0].strip()
    if os.path.basename(piece).startswith("long_"):   # a teaser of the long video: send people to YouTube
        return (f"{title}\n\n{hook}\n\nThe full story (with sources) is on YouTube: search MindShift Productivity, link in bio.\n\n"
                f"What would YOU have done? Tell me below \U0001F447\n\n{TAGS}")[:2200]
    return (f"{title}\n\n{hook}\n\nWould YOU? Tell me below \U0001F447\n\n"
            f"More psychology stories on YouTube: @MindShiftProductivity\n\n{TAGS}")[:2200]


class AssetMissing(RuntimeError):
    pass


def video_url(folder):
    """Public URL of the release asset (follow GitHub's redirect to the direct file URL).
    Shorts: release short-<slug> / <slug>.mp4.  Long videos: release long-<slug> / <slug>-teaser.mp4 (a <=75 s vertical teaser)."""
    if folder.startswith("long_"):
        slug = folder[len("long_"):]; url = f"https://github.com/{REPO}/releases/download/long-{slug}/{slug}-teaser.mp4"
    else:
        slug = folder.replace("sketch_", ""); url = f"https://github.com/{REPO}/releases/download/short-{slug}/{slug}.mp4"
    r = requests.head(url, allow_redirects=True, timeout=60)
    if r.status_code != 200:
        raise AssetMissing(f"release asset missing: {url} ({r.status_code})")
    return r.url


def post(piece):
    folder = os.path.basename(piece)
    print(f"posting {folder} to Instagram")
    container = graph("POST", f"{IG_ID}/media", media_type="REELS", video_url=video_url(folder),
                      caption=caption(piece), share_to_feed="true")["id"]
    for _ in range(60):   # Instagram processes the video first (usually < 2 min)
        time.sleep(10)
        st = graph("GET", container, fields="status_code,status")
        if st["status_code"] == "FINISHED":
            break
        if st["status_code"] == "ERROR":
            raise RuntimeError(f"Instagram could not process the video: {st.get('status')}")
    else:
        raise RuntimeError("Instagram processing timed out")
    media = graph("POST", f"{IG_ID}/media_publish", creation_id=container)["id"]
    link = graph("GET", media, fields="permalink").get("permalink")
    rec = {"media_id": media, "permalink": link, "posted_at": dt.datetime.now(dt.timezone.utc).isoformat()}
    json.dump(rec, open(os.path.join(piece, "instagram.json"), "w"), indent=2)
    print(f"posted: {link}")


def due():
    now = dt.datetime.now(dt.timezone.utc)
    out = []
    for up in sorted(glob.glob(os.path.join(ROOT, "prototype", "sketch_*", "upload.json")) + glob.glob(os.path.join(ROOT, "prototype", "long_*", "upload.json"))):
        piece = os.path.dirname(up)
        p = json.load(open(up)).get("publish_at")
        if p and dt.datetime.fromisoformat(p.replace("Z", "+00:00")) <= now and not os.path.exists(os.path.join(piece, "instagram.json")):
            out.append((p, piece))
    return [piece for _, piece in sorted(out)]


def main():
    if "--check" in sys.argv:
        return check()
    try:   # scheduled runs skip quietly (exit 0) while the Instagram token is missing/expired: no failure emails
        me = graph("GET", IG_ID, fields="username") if IG_ID and TOKEN else None
    except Exception as e:
        me = None
        print(f"Instagram token not working: {e}")
    if not me:
        print("SKIPPED: Instagram not connected yet — run prototype/instagram_setup.py once (see its docstring).")
        return
    expected = os.environ.get("INSTAGRAM_USERNAME", "mindshift_productivity").lower()
    if me.get("username", "").lower() != expected:   # never post to some other account by mistake
        print(f"SKIPPED: token belongs to @{me.get('username')}, expected @{expected}")
        return
    todo = due()
    print(f"due for Instagram: {[os.path.basename(p) for p in todo]}")
    for piece in todo:   # one post per run; an item whose video file does not exist is marked skipped so it never blocks the queue
        try:
            post(piece)
            break
        except AssetMissing as e:
            print(f"::warning::skipping {os.path.basename(piece)}: {e}")
            json.dump({"skipped": str(e), "posted_at": dt.datetime.now(dt.timezone.utc).isoformat()}, open(os.path.join(piece, "instagram.json"), "w"), indent=2)
        except Exception as e:   # any other error: count it; after 3 tries give up on this item so the rest still go out
            fl = os.path.join(piece, "instagram_failures.json")
            n = (json.load(open(fl)).get("count", 0) if os.path.exists(fl) else 0) + 1
            json.dump({"count": n, "last": str(e)[:300]}, open(fl, "w"))
            print(f"::warning::{os.path.basename(piece)} failed ({n}/3): {e}")
            if n >= 3:
                json.dump({"skipped": f"failed 3 times: {str(e)[:200]}", "posted_at": dt.datetime.now(dt.timezone.utc).isoformat()}, open(os.path.join(piece, "instagram.json"), "w"), indent=2)
            continue


if __name__ == "__main__":
    main()
