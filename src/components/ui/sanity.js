// lib/sanity.js
import { createClient } from 'next-sanity'

export const sanityClient = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'to76n1bb',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    useCdn: true,
    apiVersion: '2024-07-26',
    token: process.env.NEXT_PUBLIC_SANITY_ACCESS_TOKEN
})

export default sanityClient;