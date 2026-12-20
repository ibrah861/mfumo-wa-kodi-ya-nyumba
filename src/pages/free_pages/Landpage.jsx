import React, {useEffect, useState} from "react";

// imported photo
import hero_photo from "./images/hero_photo.png";
import Bangili from "./images/Bangili.jpg";
import kijora from "./images/kijora.jpeg";
import kitanda from "./images/kitanda.jpeg";
import kochi from "./images/kochi.jpeg";
import Lipstick from "./images/Lipstick.jpeg";
import Pesa from "./images/pesa.jpeg";
import Meza from "./images/Meza.jpeg";

import simu from "./images/simu.webp";
import tv from "./images/tv.jpg";
import vifaranga from "./images/vifaranga.jpg";

export const Landpage = () => {
    // motion
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;

        const timer = setInterval(() => {
            setCurrentIndex((prev) => {
                const totalItem = 10;
                const totalVisible = 5;
                const indexe = prev === totalItem - totalVisible ? 0 : prev + 1;
                console.log(indexe);

                return indexe;
            });
        }, 3000);

        return () => {
            clearInterval(timer);
        };
    }, [isPaused]);

    return (
        <>
            <div className="hero__section">
                <div className="content__wrapper hero_part">
                    <div className="column_hero--A">
                        <h1>Chama cha kuweka na kuchangia pesa </h1>
                        <p>
                            Chama hiki kina kusaidia wewe mwana hisa kuweka na kuchukua pesa zako kiurahsi na salama.
                            wekeza leo kwa maendeo yako ya kiuchumi
                        </p>
                        <div className="button_hero">
                            <button>Jiunge na chama</button>
                        </div>
                    </div>
                    <div className="column_hero--B">
                        <img src={hero_photo} alt="hero_photo" width={500} />
                    </div>
                </div>
            </div>
            <div className="content__wrapper images_slide">
                <p style={{textAlign: "center", fontWeight: "bolder"}}>Uwekezaji wa kiuchumi</p>

                <div className="slider_view">
                    <div
                        className="stider-track"
                        onMouseEnter={() => {
                            setIsPaused(true);
                        }}
                        onMouseLeave={() => {
                            setIsPaused(false);
                        }}
                        style={{transform: `translateX(-${currentIndex * 25}% )`}}
                    >
                        <div className="slider_card">
                            <img src={Bangili} alt="hero_image" width={150} />
                        </div>
                        <div className="slider_card">
                            <img src={kijora} alt="hero_image" width={150} />
                        </div>
                        <div className="slider_card">
                            <img src={kitanda} alt="hero_image" width={150} />
                        </div>
                        <div className="slider_card">
                            <img src={kochi} alt="hero_image" width={150} />
                        </div>
                        <div className="slider_card">
                            <img src={Lipstick} alt="hero_image" width={150} />
                        </div>
                        <div className="slider_card">
                            <img src={Pesa} alt="hero_image" width={150} />
                        </div>
                        <div className="slider_card">
                            <img src={Meza} alt="hero_image" width={150} />
                        </div>
                        <div className="slider_card">
                            <img src={vifaranga} alt="hero_image" width={150} />
                        </div>
                        <div className="slider_card">
                            <img src={simu} alt="hero_image" width={150} />
                        </div>
                        <div className="slider_card">
                            <img src={tv} alt="hero_image" width={150} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="box-content--landpage">
                <div className="content__wrapper ">
                    <p  class="head--item">Maono na Mikakati</p>
                    <div className="flex_vision">
                        <div className="box--item">a</div>
                        <div className="box--item">
                          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit nesciunt, impedit eveniet molestiae tempore blanditiis doloremque vel incidunt dignissimos, recusandae non? Vero hic sint cum rerum amet repudiandae quidem nisi.
                          Vitae distinctio atque tempora? Harum beatae alias fuga consectetur, ab earum neque animi. Hic fugiat libero vel consectetur. Vero laudantium optio hic repellendus numquam asperiores? Ducimus provident impedit inventore perspiciatis.
                          Ex aspernatur debitis dolore delectus quod pariatur iure, rem autem neque perferendis aut adipisci ipsa odio expedita magni voluptate, assumenda est quis numquam rerum quibusdam fuga sequi fugiat tempore! Quod.</p>
                        </div>
                       
                    </div>

                    <div className="flex_vision">
                       <div className="box--item">
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed officia, illo fuga enim error repellendus eos et aperiam, cumque veniam, nulla nisi perferendis! Nisi repudiandae cupiditate, repellendus minus magnam corporis?
                        Neque laudantium nam mollitia, atque ratione nostrum fugit deleniti officia reiciendis itaque accusamus est molestias tenetur ad impedit culpa iusto, ipsa id? Dignissimos placeat distinctio minima nostrum at corrupti a!
                        Quia neque praesentium totam tempora, molestiae tempore illum? Necessitatibus, vitae eum repellendus perferendis vero nostrum nam placeat qui magnam aliquid. Ab recusandae placeat commodi et voluptas molestiae vitae? Quam, perspiciatis.</p>
                       </div>
                        <div className="box--item">d</div>
                    </div>
                </div>
            </div>
        </>
    );
};
