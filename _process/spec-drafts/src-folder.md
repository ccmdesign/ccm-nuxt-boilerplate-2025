help me define a task to move all the source code for nuxt to a new folder called 'src'. 
We want to make sure everything runs form the src folder.
The objective here is organize the root folder, because the amount of documentation and extra files/folders from LLMs is making things messy.

- all the folders in the list below are required to be moved to the 'src' folder. 
  - components/
  - composables/
  - content/
  - layouts/
  - pages/
  - plugins/
  - public/
  - server/
  - tests/
  - utils/
  - content.config.ts
  - nuxt.config.ts
  - postcss.config.js

- the folders and files below, could be moved or not, only if it makes sense. We need the LLM to analyze and suggest a solution for them:
  - .nuxt/
  - .data/
  - .output/
  - dist/
  - node_modules/
  - .env
  - package.json
  - package-lock.json
  - .gitattributes
  - .gitignore

- folders and files that should remain in the root folder:
  - _process/
  - .claude
  - .codex
  - .cursor
  - .gemini
  - .specify
  - AGENTS.md
  - CLAUDE.md
  - README.md



  

