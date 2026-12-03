/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'res.cloudinary.com',
				port: '',
				pathname: '/xwql7lem/**'
			}
		]
	},
	experimental: {
		serverComponentsExternalPackages: ['bson']
	}
}

export default nextConfig
