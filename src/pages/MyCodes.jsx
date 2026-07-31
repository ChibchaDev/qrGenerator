import { NavLink } from 'react-router'
import { Link } from '../components/Link.jsx'
import { Pagination } from '../components/Pagination.jsx'

export default function MyCodes(){
    return(
        <main>
            <header>
                <Link to='/'> Create New</Link>
                <div>
                    <h3>TOTAL CODES</h3>
                </div>
            </header>
            <section>
                <Pagination />
            </section>
        </main>
    )
}