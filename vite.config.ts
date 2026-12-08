/**
 * Copyright 2026 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Allow access through the Cloudtop browser proxy (*.proxy.googlers.com).
const allowedHosts = ['.proxy.googlers.com', '.c.googlers.com']

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { allowedHosts },
  preview: { allowedHosts },
})
