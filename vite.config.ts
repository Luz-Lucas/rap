import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// On GitHub Actions, project pages are served from /<repo>/ — derive it so the
// config keeps working if the repository is renamed. Locally, base stays '/'.
const repo = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = repo && !repo.endsWith('.github.io') ? `/${repo}/` : '/'

export default defineConfig({
  plugins: [react()],
  base,
})
