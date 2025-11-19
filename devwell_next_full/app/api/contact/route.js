import { NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function POST(req){
  try{
    const form = await req.formData()
    const name = form.get('name') || ''
    const email = form.get('email') || ''
    const subject = form.get('subject') || ''
    const message = form.get('message') || ''

    // write to a local file (demo). In production, replace with SendGrid/Mailgun or SMTP.
    const dataDir = path.resolve(process.cwd(), '.vercel_contact')
    try{ fs.mkdirSync(dataDir, { recursive: true }) }catch(e){}
    const file = path.join(dataDir, Date.now() + '.json')
    fs.writeFileSync(file, JSON.stringify({name,email,subject,message,ts:Date.now()}))
    return NextResponse.json({ ok:true, message:'Mensagem recebida (demo).'}, { status:200 })
  }catch(err){
    return NextResponse.json({ ok:false, error: String(err) }, { status:500 })
  }
}
