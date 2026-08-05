import { useNavigate } from "react-router";
import { saveTemplate } from "../utils/templateStorage";
import { templates } from "../data/templates";
import QrPreview from "./QrPreview";
import styles from './TemplateList.module.css'

export function TemplateList() {

    const navigate = useNavigate();

    const handleSelect = (template) => {
        saveTemplate(template.config);
        navigate("/");
    };

    return (
        <>
        <section className={styles.templatesHeader}>
            <h3>Templates</h3>
            <p>Choose a style and get started instantly</p>
        </section>

        <div className={styles.templates}>
            

            {templates.map(template => (

                <div
                    key={template.id}
                    className={styles.card}
                    onClick={() => handleSelect(template)}
                >

                    <QrPreview
                        text="https://ejemplo.com"
                        size={150}
                        foreground={template.config.foreground}
                        background={template.config.background}
                        logo={template.config.logo}
                        errorCorrection={template.config.errorCorrection}
                        onReady={() => {}}
                    />

                    <h3>{template.name}</h3>
                    <p>{template.description}</p>

                </div>

            ))}

        </div>
        </>
    );
}