/** @type {import('next').NextConfig} */
const desktop = process.env.ADVOCATE_DESKTOP_BUILD === '1';
const config = desktop ? { output: 'export', trailingSlash: true, images: { unoptimized: true } } : {};
export default config;
