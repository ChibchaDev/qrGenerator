import { useState } from "react";
import styles from './Generator.module.css'
import QrPreview from "../components/QrPreview.jsx";

const sizes = [128, 256, 512, 1024];
export default function QrGenerator() {
    const [text, setText] = useState("");
    
    const [index, setIndex] = useState(1);
    const [foreground, setForeground] = useState('#000000');
    const [background, setBackground] = useState('#ffffff');
    const [logo, setLogo] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [errorCorrection, setErrorCorrection] = useState("M");

    const handleDragOver = (e) => {
      e.preventDefault();
      setIsDragging(true);
    };

    const handleDragLeave = () => {
      setIsDragging(false);
    };

    const handleDrop = (e) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];

      if (file && file.type.startsWith("image/")) {
        setLogo(file);
      }
    };

    const handleFileChange = (e) => {
      const file = e.target.files[0];

      if (file) {
        setLogo(file);
      }
    };
    
    return(
         <main className={styles.container}>
        <section className={styles.qrConfiguration}>
          <h2>Configuration</h2>
          <p>Customnize your QR code parameters.</p>

          <h3>Content (Text or URL)</h3>
          <input 
            type="url" 
            placeholder='www.ejemplo.com' 
            name="text"
            value={text}
            onChange={(e) => setText(e.target.value)} />
        
            <div className={styles.titleSlider}>
                <h3>Size</h3>
                <label>{sizes[index]}px</label>
            </div>

            <input
                type="range"
                min="0"
                max="3"
                step="1"
                value={index}
                onChange={(e) => setIndex(Number(e.target.value))}
                className={styles.slider}
            />

          <h3>Error Correction Level</h3>
          <div className={styles.containerButtonLevel}> 
            {["L", "M", "Q", "H"].map((level) => (
              <button
                key={level}
                onClick={() => setErrorCorrection(level)}
                className={
                  errorCorrection === level
                    ? styles.buttonLevelActive
                    : styles.buttonLevel
                }
              >
                {level}
              </button>
            ))}           
          </div>

            <div className={styles.qrColor}>

            
          <div className={styles.colorForeground}>
            <h3>Foreground</h3>
            <div className={styles.colorContainer}>
                <input
                    type="color"
                    value={foreground}
                    onChange={(e) => setForeground(e.target.value)}
                    className={styles.colorPicker}
                />

                <span>{foreground}</span>
            </div>

          </div>

          <div className={styles.colorBackground}>

            <h3>Background</h3>
            <div className={styles.colorContainer}>
                <input
                    type="color"
                    value={background}
                    onChange={(e) => setBackground(e.target.value)}
                    className={styles.colorPicker}
                />

                <span>{background}</span>
            </div>
          </div>
          </div>

          <h3>Center Logo</h3>
          <div
            className={`${styles.dropZone} ${isDragging ? styles.active : ""}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input
              type="file"
              id="logo"
              accept="image/*"
              onChange={handleFileChange}
              hidden
            />

            <label htmlFor="logo">
              {logo ? (
                <>
                  <img
                    src={URL.createObjectURL(logo)}
                    alt="Logo"
                    className={styles.preview}
                  />
                  <p>{logo.name}</p>
                </>
              ) : (
                <>
                  <h3>📁 Drag & drop</h3>
                  <p>or click to upload</p>
                </>
              )}
            </label>
          </div>

        </section>
        <section className={styles.qrPreview}>
          <header>
            <QrPreview 
              text={text}
              size={sizes[index]}
              foreground={foreground}
              background={background}
              logo={logo}
              errorCorrection={errorCorrection}
            />
          </header>
          <footer className={styles.containerButtonDownload}>
            <button className={styles.buttonDownload}>PNG</button>
            <button className={styles.buttonDownload}>SVG</button>
            <button className={styles.buttonDownload}>Download PDF</button>
          </footer>
        </section>
      </main>
    )
}