import { NavLink } from 'react-router'
import { Link } from '../components/Link.jsx'
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import QrPreview from "../components/QrPreview.jsx";
import { Pagination } from "../components/Pagination.jsx";
import { getQrs, deleteQr } from "../utils/localStorage";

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
            <header>
                <Link to='/'> Create New</Link>
                <div>
                    <h3>TOTAL CODES {total}</h3>
                </div>
            </header>
            <section>
                <table>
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
                                    <button onClick={() => handleDownload(qr)}>
                                        Download
                                    </button>

                                    <button
                                        onClick={() => handleDelete(qr.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>
                        ))}

                    </tbody>
                </table>
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            </section>
        </main>
    )
}