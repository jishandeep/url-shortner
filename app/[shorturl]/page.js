import { redirect } from "next/navigation"
import clientPromise from "@/lib/mongodb"


export default async function Page({ params }) {
    const shorturl = (await params).shorturl

    const client = await clientPromise;
    const db = client.db("bitlinks")
    const collection = db.collection("url")

    const doc = await collection.findOne({shorturl: shorturl})
    if(doc){
        // Ensure URL has a protocol prefix so redirect goes to the external site
        let targetUrl = doc.url
        if (!/^https?:\/\//i.test(targetUrl)) {
            targetUrl = "https://" + targetUrl
        }
        redirect(targetUrl)
    }
    else{
        redirect(`${process.env.NEXT_PUBLIC_HOST}`)
    }
}