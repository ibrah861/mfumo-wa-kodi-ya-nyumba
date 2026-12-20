import React, {useState} from "react";

// import external file
import userSvg from "./imageFolder/avatar.png";
import pdfSvg from "./imageFolder/pdf_svg.png"
import {Loader} from "../UI_component/Loader";
//  end of image importation

export const ViewNotification = () => {
    // all states
    const [viewfile, setViewFile] = useState(false);

    // view file function
    const viewFile = () => {
        setViewFile(true);

        setTimeout(() => {
            console.log("Open file");
            setViewFile(false);
        }, 1000);
    };

    return (
        <div className="content__wrapper grid__view--notification">
            <div className="grid--colum__A">
                <div className="user__view">
                    <div className="image_box2">
                        <img src={userSvg} alt="user_image" />
                    </div>
                    <div className="user__name">
                        <p>ASHA OTHMAN AL-MASI</p>
                        <p>0773 820 021</p>
                    </div>
                </div>
                <div className="document_holder">
                    <p>PDF file</p>
                    <div className="pdf_file">
                        <p>Tafadhali bonyeza na angalia ujumbe katika kitufe kilicho andikwa "Angalia ujumbe"</p>

                        <div className="__file">File name : C654tv</div>

                        <div className="view__content__box">
                            <div className="btn_box">
                                <button className="view_file--btn" onClick={viewFile}>
                                    Angalia ujumbe
                                </button>
                            </div>

                            {viewfile && (
                                <div className="loader_file">
                                    <p>Loading file...</p>
                                    <Loader />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <div className="grid--colum__B">
                <p>Jumbe za zamani</p>
                <div className="recently__contents">
                    <div className="file_recent">
                        <div className="flex__col--A">
                           <div className="day_date">
                             <p>Monday</p>
                            <p className="_date">22/09/2026</p>
                           </div>

                           <div className="time_content">
                            1:00 pm
                           </div>
                        </div>
                        <div className="flex__col--B">
                            <div className="pdf_svg">
                                <img src={pdfSvg} alt="pdf_svg" width={50}/>
                            </div>
                            <div className="pdf__name">
                              < p>Mkataba wa mk... </p>
                            </div>
                        </div>
                    </div>
                    <div className="file_recent">
                        <div className="flex__col--A">
                           <div className="day_date">
                             <p>Monday</p>
                            <p className="_date">22/09/2026</p>
                           </div>

                           <div className="time_content">
                            1:00 pm
                           </div>
                        </div>
                        <div className="flex__col--B">
                            <div className="pdf_svg">
                                <img src={pdfSvg} alt="pdf_svg" width={50}/>
                            </div>
                            <div className="pdf__name">
                              < p>Mkataba wa mk... </p>
                            </div>
                        </div>
                    </div>
                    <div className="file_recent">
                        <div className="flex__col--A">
                           <div className="day_date">
                             <p>Monday</p>
                            <p className="_date">22/09/2026</p>
                           </div>

                           <div className="time_content">
                            1:00 pm
                           </div>
                        </div>
                        <div className="flex__col--B">
                            <div className="pdf_svg">
                                <img src={pdfSvg} alt="pdf_svg" width={50}/>
                            </div>
                            <div className="pdf__name">
                              < p>Mkataba wa mk... </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="filter_pdf">
                    <div className="filter_input">
                        <input type="text" placeholder="Filter by number"/>
                    </div>
                    <div className="filter_btn2">
                        <button>Filter &nbsp; Document</button>
                    </div>
                </div>
                
            </div>
        </div>
    );
};
