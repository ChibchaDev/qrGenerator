import { useState } from "react";
import styles from './Generator.module.css'

const sizes = [128, 256, 512, 1024];
export default function QrGenerator() {
    const [size, setSize] = useState(200);
    const [index, setIndex] = useState(1);
    const [foreground, setForeground] = useState(1);
    const [background, setBackground] = useState(1);
    
    return(
         <main className={styles.container}>
        <section className={styles.qrConfiguration}>
          <h2>Configuration</h2>
          <p>Customnize your QR code parameters.</p>

          <h3>Content (Text or URL)</h3>
          <input type="url" placeholder='www.ejemplo.com' name="text" id="" />
        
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
          <button className={styles.buttonLevel}>L</button>
          <button className={styles.buttonLevel}>M</button>
          <button className={styles.buttonLevel}>Q</button>
          <button className={styles.buttonLevel}>H</button>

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

                <span>{foreground}</span>
            </div>
          </div>
          </div>

          <h3>Center Logo</h3>
          <input type="file" src="" alt="" />

        </section>
        <section className={styles.qrPreview}>
          <header>
            <img src="src/assets/hero.png" alt="" />
          </header>
          <footer>
            <button>PNG</button>
            <button>SVG</button>
            <button>Download PDF</button>
          </footer>
        </section>
      </main>
    )
}