import React from "react";
import './Header.css'
import Button from "../../Atoms/Button/Button";

const Header = () => {
    return (
        <>
            <header className="header">
                <h1 className="title">Ameth Toledo</h1>
                    <Button></Button>
                <button className="btn-login">Login</button>
            </header>
        </>
    )
}

export default Header;