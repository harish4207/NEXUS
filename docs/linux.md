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