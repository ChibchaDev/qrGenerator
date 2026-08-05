export const templates = [
  {
    id: 1,
    name: "Clásico",
    description: "QR blanco y negro",
    config: {
      width: 256,
      height: 256,
      foreground: "#000000",
      background: "#FFFFFF",
      errorCorrection: "M",
      logo: null
    }
  },
  {
    id: 2,
    name: "Empresarial",
    description: "Azul corporativo",
    config: {
      width: 512,
      height: 512,
      foreground: "#0F4C81",
      background: "#FFFFFF",
      errorCorrection: "H",
      logo: null
    }
  },
  {
    id: 3,
    name: "Oscuro",
    description: "Modo Dark",
    config: {
      width: 512,
      height: 512,
      foreground: "#FFFFFF",
      background: "#1E1E1E",
      errorCorrection: "Q",
      logo: null
    }
  }
];