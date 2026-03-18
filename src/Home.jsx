import React from "react";
import { Link, useNavigate } from "react-router-dom";

export const Home = () => {
    const navigate = useNavigate()
    return (
        <>
            <section id="home" className="p-10 mt-5">
                <div className="container w-100 h-100">
                    <div className="row">
                        <h1 className="display-1 p-5 text-center fw-bold">Make your marketing unstoppable powered by data, driven by strategy!</h1>
                        <div className="text-center">
                            <button onClick={() => navigate("/campaign engagement prediction")} className="btn btn-dark mx-2 px-4 py-2 my-2">Campaign Prediction</button>
                            <button className="btn" style={{
                                outline: "none",
                                border: "none",
                            }}>
                                <Link to={"/chatbot"} className="btn btn-outline-dark mx-2 px-4 py-2 my-2">Chat With Our Bot</Link>
                            </button>
                        </div>
                        <img src="/Hero.svg" data-aos="fade-up" className="img-fluid" alt="Hero" />
                    </div>
                </div>
            </section>
            {/* <section id="split" className="container py-5" style={{
                minHeight:"100vh",
                width:"100vw"
            }}>
                <div className="row pt-5 mt-5">
                    <div className="col-lg-6">
                        <p className="fs-5 fw-bold">Having Dataset?</p>
                        <h1 className="display-2 fw-bold">Need to Cleaned</h1>
                        <h1 className="display-2 fw-bold">Need to Standardized</h1>
                        <Link to={"/clean and standarize"} className="btn btn-dark w-100 mt-4 py-2">Clean & Standardized</Link>
                    </div>
                    <div className="col-lg-6">
                        <p className="fs-5 fw-bold">Having Dataset?</p>
                        <h1 className="display-2 fw-bold">Need to Cleaned</h1>
                        <h1 className="display-2 fw-bold">Need to Standardized</h1>
                        <Link to={"/clean and standarize"} className="btn btn-dark w-100 mt-4 py-2">Clean & Standardized</Link>
                    </div>
                </div>
            </section> */}
            <section id="clean" className="container py-5" style={{
                minHeight: "100vh",
                width: "100vw"
            }}>
                <div className="row pt-5">
                    <div className="col-lg-6 d-block d-lg-none">
                        <img src="/excel.png" alt="" className="img-fluid" />
                    </div>
                    <div className="col-lg-6">
                        <p className="fs-5 fw-bold">Having Dataset?</p>
                        <h1 className="display-2 fw-bold">Need to Cleaned</h1>
                        <h1 className="display-2 fw-bold">Need to Standardized</h1>
                        <Link to={"/clean and standarize"} className="btn btn-dark w-100 mt-4 py-2">Clean & Standardized</Link>
                    </div>
                    <div className="col-lg-6 d-none d-lg-block">
                        <img src="/excel.png" alt="" className="img-fluid" />
                    </div>
                </div>
            </section>
            <section id="cluster" className="container py-5" style={{
                minHeight: "100vh",
                width: "100vw"
            }}>
                <div className="row pt-5">
                    <div className="col-lg-6">
                        <img src="/cluster.png" alt="" className="img-fluid" />
                    </div>
                    <div className="col-lg-6">
                        <p className="fs-5 fw-bold">Visulaize Your Data?</p>
                        <h1 className="display-2 fw-bold">Cluster and</h1>
                        <h1 className="display-2 fw-bold">See the Visualization</h1>
                        <Link to={"/segment"} className="btn btn-dark w-100 mt-4 py-2">Make Cluster's</Link>
                    </div>
                </div>
            </section>
        </>
    );
};
