import { useEffect, useRef } from "react";
import QRCodeStyling from "qr-code-styling";

const qrCode = new QRCodeStyling({
  width: 256,
  height: 256,
  data: "",
  image: "",
  dotsOptions: {
    color: "#000000",
    type: "rounded",
  },
  backgroundOptions: {
    color: "#ffffff",
  },
});

export default function QrPreview({
    text,
    size,
    foreground,
    background,
    logo,
    errorCorrection,
}){
    const qrRef = useRef(null);

    useEffect(() =>{
        if (qrRef.current && qrRef.current.childNodes.length === 0){
            qrCode.append(qrRef.current);
        }
    }, []);

    useEffect(() =>{
        qrCode.update({
            width: size,
            height: size,
            data: text || "https://ejemplo.com",
            image: logo ? URL.createObjectURL(logo) : "",
            qrOptions: {
                errorCorrectionLevel: errorCorrection,
            },
            dotsOptions:{
                color: foreground,
                type: "rounded",
            },
            backgroundOptions: {
                color: background,
            },
        });
    }, [text, size, foreground, background, logo, errorCorrection]);

    return <div ref={qrRef}/>
}