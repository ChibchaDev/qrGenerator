import { useEffect, useRef } from "react";
import QRCodeStyling from "qr-code-styling";

export default function QrPreview({
    text,
    size,
    foreground,
    background,
    logo,
    errorCorrection,
    onReady,
}){
    const qrRef = useRef(null);
    const logoUrl = useRef(null);

    const qrCode = useRef(
        new QRCodeStyling({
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
        })
    );

    useEffect(() =>{
        if (qrRef.current && qrRef.current.childNodes.length === 0){
            qrCode.current.append(qrRef.current);
        }

        onReady({
        downloadPNG: () => {
            qrCode.current.download({
            name: "qr-code",
            extension: "png",
            });
        },

        downloadSVG: () => {
            qrCode.current.download({
            name: "qr-code",
            extension: "svg",
            });
        },

        downloadPDF: () => {
            // aquí después agregas la lógica del PDF
            console.log("PDF");
        },
        });
    }, []);

    useEffect(() =>{

        if (logoUrl.current) {
        URL.revokeObjectURL(logoUrl.current);
        }

        logoUrl.current = logo
            ? URL.createObjectURL(logo)
            : "";

        qrCode.current.update({
            width: size,
            height: size,
            data: text || "https://ejemplo.com",
            image: logoUrl.current,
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