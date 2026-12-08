# HTTP notes (Day 6)

## Request vs response
- **Request** (client → server): method + URL + headers + optional body
- **Response** (server → client): status code + headers + body (usually JSON)

## Methods
| Method | Used for | Example |
|---|---|---|
| GET | read data | get a user's profile |
| POST | create something new | create a post → 201 |
| PUT | replace the whole thing |  |
| PATCH | change part of it |  |
| DELETE | remove it |  |

## Status codes I saw
| Code | Meaning | Where I saw it |
|---|---|---|
| 200 OK | it worked | `curl -i https://api.github.com/users/harish4207` |
| 201 Created | something new was created | POST to jsonplaceholder → got id 101 |
| 301 Moved Permanently |  | `curl -I http://google.com` |
| 404 Not Found |  | non-existent GitHub user |
| 401 vs 403 | 401 = not logged in, 403 = logged in but not allowed | (not seen yet) |
| 500 | the server crashed or has a bug | (not seen yet) |

## Headers I learned
- `content-type`: what kind of data the body is (JSON, HTML…)
- `location`: 
- `x-ratelimit-remaining`: how many more requests I'm allowed this hour
- `access-control-allow-origin`: CORS, which websites may call this API

## curl flags
| Flag | Does |
|---|---|
| `-i` | show status + headers + body |
| `-I` | show only status + headers |
| `-X POST` | choose the method |
| `-H "…"` | send a header |
| `-d '…'` | send a body |