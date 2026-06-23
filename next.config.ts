import type { NextConfig } from 'next'
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare'

initOpenNextCloudflareForDev()

const nextConfig: NextConfig = {
  transpilePackages: [
    '@carbon/react',
    '@carbon/icons-react',
    '@carbon/styles',
    'carbon-components-react',
  ],
}

export default nextConfig
