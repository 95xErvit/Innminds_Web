import { NextRequest, NextResponse } from "next/server"
import  nodemailer from 'nodemailer';
import axios from "axios";

export async function POST(request: NextRequest)
{
    const data = await request.json()
    console.log(data.data)

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, 
        pass: process.env.EMAIL_PASSWORD, 
      },
    });

    console.log({use : process.env.EMAIL_USER, pas:process.env.EMAIL_PASSWORD })
    const mailOptions = {
      from: process.env.EMAIL_USER, 
      to: process.env.EMAIL_USER,
      subject: "Nos envio una solicitud", 
      text: "La persona " + data.data.Nombre + " con telefono tal: " + data.data.Telefono + " email tal: " + data.data.Correo + " con una descripcion " + data.data.Mensaje, 
    };

    await axios.post(`${process.env.HOST_API}/Api/Innminds/Crear`,data)
    
    try 
    {
      const info = await transporter.sendMail(mailOptions);
      console.log('Email sent: ' + info.response);
      
      return NextResponse.json({mensaje: "Email enviado correctamente", data: info.response}, { status: 200 })
      
    } catch (error) {
      console.log('Email sent: ' +error);
      return NextResponse.json({ mensaje: "Error", data: error}, { status: 400 })
    }
  }