import React from 'react'

const Navbar = () => {
    return (
        <div className="container mt-3">
            <ul className="nav nav-pills gap-2">

                <li className="nav-item">
                    <a className="nav-link active" href="#">Home</a>
                </li>

                <li className="nav-item">
                    <a className="nav-link" href="#">Dashboard</a>
                </li>

                <li className="nav-item">
                    <a className="nav-link" href="#">Products</a>
                </li>

                <li className="nav-item">
                    <a className="nav-link" href="#">Services</a>
                </li>

                <li className="nav-item">
                    <a className="nav-link" href="#">Analytics</a>
                </li>

                <li className="nav-item">
                    <a className="nav-link" href="#">Reports</a>
                </li>

                <li className="nav-item">
                    <a className="nav-link" href="#">Settings</a>
                </li>

                <li className="nav-item">
                    <a className="nav-link" href="#">Help</a>
                </li>

            </ul>
        </div>
    )
}

export default Navbar