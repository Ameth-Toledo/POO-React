import React from "react";
import Button from "../../Atoms/Button/Button";

const CardProduct = ({ imgSrc, description, price }) => {
    return (
        <>
        <div className="card-product">
            <img src={ imgSrc } alt="" />
            <p className="">{ description }</p>
            <p className="price">{ price }</p>
            <Button></Button>
        </div>
        </>
    )
}

export default CardProduct;