# gavintn.github.io

personal site. built with astro, published by github pages. you only ever edit text files; you never need to touch code.

## add a log entry

1. open `src/content/log/` on github.com.
2. open `TEMPLATE.md.txt` and copy its text. then click "add file" > "create new file" and name it like `2026-12-05-my-note.md` (must end in `.md`).
3. paste the template in, change `title`, `date`, and `type` (`note` or `writeup`), then write your note under the second `---`.
4. click "commit changes". the site rebuilds in about a minute.

## add a project

same as above, but in `src/content/projects/`. copy `homelab.md` and change the top block:
`title`, `order` (position in the list), `status` (`running`, `shipped`, `in progress`, or `planned`), `blurb` (one line).

## change a skill

edit `src/data/skills.json`. each skill is one line with `name`, `group` (`know`, `assisted`, or `learning`) and `note`. keep the commas and quotes exactly as they are.

## if something breaks

check the "actions" tab on github for a red x, and paste the error to claude.

## add an ai project

same as "add a project", but in `src/content/ai-projects/`. copy `war-sim.md`. `status` can also be `dropped`.
