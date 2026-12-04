# Linux cheat sheet (Part 1)

Learned on Day 1 in WSL Ubuntu 24.04.

## Navigation
| Command | What it does (my words) | Example |
|---|---|---|
| `pwd` | shows where I am right now (full path) | `pwd` → /home/satag |
| `ls` | lists the files in this folder | `ls` |
| `ls -la` | lists all files, including hidden ones (starting with .), with details | `ls -la` |
| `cd <folder>` | change directory to that folder | `cd playground/day1` |
| `cd ~` | go to my home folder (/home/satag) | `cd ~` |
| `cd ..` | go up one folder | `cd ..` |
| `cd -` | jump back to the previous folder, like Alt+Tab | `cd -` |
| `cd` (alone) | goes straight to my home folder, same as cd ~ | `cd` |
| `find` | searches for files or folders by name | `find . -maxdepth 3 -name ".git" -type d` |

## Files and folders
| Command | What it does (my words) | Example |
|---|---|---|
| `mkdir -p` | creates a folder, plus any parent folders it needs, in one go | `mkdir -p logs/2026/dec` |
| `touch` | creates an empty file | `touch a.txt b.txt` |
| `echo "text" > file` | writes text into the file; replaces what was there | `echo "hello nexus" > a.txt` |
| `echo "text" >> file` | adds the line at the end; keeps what was there | `echo "second line" >> a.txt` |
| `cat` | shows the content inside a file | `cat a.txt` |
| `less` | opens a long file to scroll through (q to quit) | `less /etc/os-release` |
| `cp` | copies a file; overwrites the target without asking | `cp a.txt b.txt` |
| `mv` | moves a file, or renames it | `mv b.txt notes.txt` |
| `rm` | deletes files (no Recycle Bin!) | `rm c.txt` |
| `rm -r` | deletes a folder and everything inside it | `rm -r logs` |

## System
| Command | What it does (my words) | Example |
|---|---|---|
| `sudo` | runs a command as administrator; asks for my password | `sudo apt update` |
| `apt update && apt upgrade` | updates Ubuntu's software (like Windows Update) | `sudo apt update && sudo apt upgrade -y` |
| `passwd` | changes a password | `passwd satag` |
| `git config --global` | sets git's name and email; --list shows them | `git config --global --list` |

## Paths
| Path | Means |
|---|---|
| `/` | root: the very top folder of the whole Linux system |
| `~` | my home folder (/home/satag) |
| `.` and `..` | `.` = this folder, `..` = the folder above |
| `/mnt/d` | my Windows D: drive, seen from Linux |
| starts with `/` | absolute path: starts from the root |
| no `/` at the start | relative path: starts from where I am |

## Lessons from my mistakes
1. `ls/mnt/d` failed because there was no space: always command, space, path.
2. `mv app.log /logs` gave "Permission denied" because the leading `/` meant the root folder, and only the admin can write there. I meant `logs` (relative).
3. `rm logs` failed because logs is a folder. Folders need `rm -r`.
4. `rm rm -r logs` still deleted logs because rm deletes every target in the line, even if one of them fails. Read the line before Enter.
5. `---global` failed because long options take exactly two dashes (`--global`).
6. `cp a.txt b.txt` overwrote b.txt without asking. To be warned first: `cp -i`, `mv -i`, `rm -i`.
7. Linux is case-sensitive (`NEXUS` ≠ `nexus`), except on Windows drives under /mnt.

## Shortcuts
- Tab = autocomplete the file or folder name
- ↑ arrow = bring back commands I used recently
- Ctrl+C = stop or cancel the running command (NOT copy)
- Ctrl+Shift+C / Ctrl+Shift+V = copy / paste in the terminal
## Part 2: permissions, grep, pipes

### Permissions
| Command | What it does (my words) | Example |
|---|---|---|
| `ls -l` | shows details of a file, including its permissions | `ls -l hello.sh` → -rw-r--r-- |
| `chmod +x` | adds execute (x) permission, so the file can run as a program | `chmod +x hello.sh` |
| `./file` | runs a file from the current folder | `./hello.sh` |
| `chmod 755` | owner: read+write+run (7); group and others: read+run (5) | `chmod 755 hello.sh` → -rwxr-xr-x |
| `chmod 644` | owner: read+write (6); group and others: read only (4) | `chmod 644 hello.sh` → -rw-r--r-- |

Reading `-rwxr-xr-x`: 1st character = file (-) or folder (d), then 3 groups: owner | group | others.
Numbers: r = 4, w = 2, x = 1 → 7 = rwx, 6 = rw-, 5 = r-x, 4 = r--.
755 is typical for scripts, 644 for normal files.

### Searching and counting
| Command | What it does (my words) | Example |
|---|---|---|
| `grep` | finds lines containing some text inside a file | `grep ERROR app.log` |
| `grep -n` | same, plus the line number of each match | `grep -n ERROR app.log` → 51:ERROR… |
| `grep -i` | ignores upper/lower case (error = ERROR) | `grep -i error app.log` |
| `grep -c` | counts how many lines match | `grep -c INFO app.log` → 50 |
| `grep -v` | shows the lines that do NOT match | `grep -v INFO app.log` |
| `wc -l` | counts the lines in a file | `wc -l app.log` → 52 |
| `head -5` | shows the first 5 lines | `head -5 app.log` |
| `tail -3` | shows the last 3 lines | `tail -3 app.log` |

### Redirects and pipes
| Symbol | What it does (my words) | Example |
|---|---|---|
| no symbol | output goes to the screen | `echo "hi"` → prints on screen |
| `>` | sends output into a file, replacing what's there | `echo "hi" > a.txt` |
| `>>` | sends output into a file, adding at the end | `echo "hi" >> a.txt` |
| `\|` (pipe) | passes one command's output into the next command | `grep INFO app.log \| wc -l` → 50 |

### My pipeline: top 10 words in the README
cat readme.md | tr -d '[:punct:]' | tr -s ' ' '\n' | tr 'A-Z' 'a-z' | sort | uniq -c | sort -nr | head -10

1. `cat readme.md` → prints the file's text
2. `tr -d '[:punct:]'` → deletes punctuation (commas, dots…)
3. `tr -s ' ' '\n'` → turns spaces into new lines, giving one word per line
4. `tr 'A-Z' 'a-z'` → makes everything lowercase (The = the)
5. `sort` → puts identical words next to each other
6. `uniq -c` → merges identical neighbours and counts them
7. `sort -nr` → sorts by that count, biggest first
8. `head -10` → keeps the top 10

### Lessons
1. `./hello.sh` said "Permission denied" because the file had no x (execute) permission. `chmod +x` fixed it.
2. Without `>` or `>>`, echo prints to the screen, not to a file.
3. My prompt got glued to the last word because readme.md has no newline at the end.
4. Pipe `|` ≠ root `/`. `grep -n` = line numbers, `grep -c` = count.