import React from "react";

// import external file
import userSvg from "./imageFolder/avatar.png";


//  end of image importation

export const Notification = () => {
  return (
    <div className="content__wrapper">
      <div className="notification__content">
        <div className="__content">
          <p>Notification</p>
          <div className="notification__description">
            <p>Tazama jumbe zilizo ingia ili upate kujua yanayo endelea</p>
          </div>
          <div className="notification_box_container">

            <div className="box_content">
              <div className="image_box">
                <img src={userSvg} alt="user_image" width={50} />
              </div>

              <div className="pdf_file">
                <p>pdf_file : C835-y6_835</p>
              </div>

              <p>103</p>
            </div>
            <div className="box_content">
              <div className="image_box">
                <img src={userSvg} alt="user_image" width={50} />
              </div>

              <div className="pdf_file">
                <p>pdf_file : C835-y6_835</p>
              </div>

              <p>104</p>
            </div>
            <div className="box_content">
              <div className="image_box">
                <img src={userSvg} alt="user_image" width={50} />
              </div>

              <div className="pdf_file">
                <p>pdf_file : C835-y6_835</p>
              </div>

              <p>105</p>
            </div>
            <div className="box_content">
              <div className="image_box">
                <img src={userSvg} alt="user_image" width={50} />
              </div>

              <div className="pdf_file">
                <p>pdf_file : C835-y6_835</p>
              </div>

              <p>106</p>
            </div>
          </div>

          <div className="file__name">
            <p>file name : &nbsp; pdf_file : C835-y6_835</p>
          </div>

          <div className="filter__notification">
            <p>Chuja notification</p>
            <div className="filter__description">
              Chagua notification ambazo unataka kuona peke yake kwa kuandika nambari ya mwanachama katika kiboksi hapo chini
            </div>
            <div className="filter__box">
              <input type="text" placeholder="Andika nambari kuchuja ( 103 )" />
              <button className="filter_btn">Chuja</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
