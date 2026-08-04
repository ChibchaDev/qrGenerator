import { NavLink } from 'react-router'
import { Link } from '../components/Link.jsx'
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import QrPreview from "../components/QrPreview.jsx";
import { Pagination } from "../components/Pagination.jsx";
import { getQrs, deleteQr } from "../utils/localStorage";
import styles from './MyCodes.module.css';

const RESULTS_PER_PAGE = 3;

export default function MyCodes(){
    const [qrs, setQrs] = useState([]);
    const [searchParams, setSearchParams] = useSearchParams();

    const currentPage = Number(searchParams.get("page")) || 1;

    useEffect(() => {
        setQrs(getQrs());
    }, []);

    const handleDownload = (qr) => {
        const link = document.createElement("a");

        link.href = qr.preview;
        link.download = `qr-code-${qr.id}.png`;

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);
    };

    const handleDelete = (id) => {
        deleteQr(id);
        setQrs(getQrs());
    };

    const total = qrs.length;
    const totalPages = Math.ceil(
        total / RESULTS_PER_PAGE
    );

    const startIndex = (currentPage - 1) * RESULTS_PER_PAGE;

    const currentQrs = qrs.slice(
        startIndex,
        startIndex + RESULTS_PER_PAGE
    );

    const handlePageChange = (page) => {

        if (page === 1) {
            setSearchParams({});
        } else {
            setSearchParams({
                page
            });
        }

    };

    useEffect(() => {

        const params = new URLSearchParams();

        if (currentPage > 1) {
            params.set("page", currentPage);
        }

        setSearchParams(params);

    }, [currentPage, setSearchParams]);

    return(
        <main>
            <section className={styles.headerMyCodes}>
                <header>
                    <p>Manage and organize your generated QR assets</p>
                    <Link to='/'>
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-plus">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M12 5l0 14" />
                            <path d="M5 12l14 0" />
                        </svg>
                        Create New
                    </Link>
                </header>
                
                <footer className={styles.codesInformation}>
                    <p>
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-qrcode">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M4 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" />
                            <path d="M7 17l0 .01" />
                            <path d="M14 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" />
                            <path d="M7 7l0 .01" />
                            <path d="M4 15a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -4" />
                            <path d="M17 7l0 .01" />
                            <path d="M14 14l3 0" />
                            <path d="M20 14l0 .01" />
                            <path d="M14 14l0 3" />
                            <path d="M14 20l3 0" />
                            <path d="M17 17l3 0" />
                            <path d="M20 17l0 3" />
                        </svg>
                        TOTAL CODES: {total}
                    </p>
                </footer>
            </section>
            <section className={styles.containerTable}>
                <table className={styles.tabla}>
                    <thead>
                        <tr>
                            <th>Preview</th>
                            <th>Link</th>
                            <th>Created</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {currentQrs.map(qr => (
                            <tr key={qr.id}>

                                <td>
                                    <img
                                        src={qr.preview}
                                        width={70}
                                        alt=""
                                    />
                                </td>

                                <td>{qr.text}</td>

                                <td>
                                    {new Date(qr.createdAt).toLocaleDateString()}
                                </td>

                                <td>
                                    <button className={styles.buttonActions} onClick={() => handleDownload(qr)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-download">
                                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                            <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2" />
                                            <path d="M7 11l5 5l5 -5" />
                                            <path d="M12 4l0 12" />
                                        </svg>
                                    </button>

                                    <button 
                                        className={styles.buttonActions}
                                        onClick={() => handleDelete(qr.id)}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="icon icon-tabler icons-tabler-outline icon-tabler-trash">
                                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                            <path d="M4 7l16 0" />
                                            <path d="M10 11l0 6" />
                                            <path d="M14 11l0 6" />
                                            <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                                            <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" />
                                        </svg>
                                    </button>

                                </td>

                            </tr>
                        ))}

                    </tbody>
                </table>
                
            </section>
            <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
        </main>
    )
}