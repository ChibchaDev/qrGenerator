import styles from './Pagination.module.css';
import { NavLink } from 'react-router'
import { Link } from './Link.jsx'

export function Pagination({currentPage=1, totalPages=10, onPageChange}){
    const pages = Array.from({length: totalPages}, (_, i) => i + 1);

    const isFirstPage = currentPage === 1;
    const isLastPage = currentPage === totalPages;

    const stylePrevButton = isFirstPage ? {pointerEvents: 'none', opacity: 0.5}: {};
    const styleNextButton = isLastPage ? {pointerEvents: 'none', opacity: 0.5}: {};

    const handlePrevClick = (e) => {
        e.preventDefault();
        if(!isFirstPage){
            onPageChange(currentPage-1);
        }
    };

    const handleNextClick = (e) => {
        e.preventDefault();
        if(!isLastPage){
            onPageChange(currentPage+1);
        }
    };

    return(
        <nav className={styles.pagination}>
            <NavLink></NavLink>

        </nav>
    )
}