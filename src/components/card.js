import React, { useState, useEffect, useMemo } from "react";
import styled from "styled-components";
import { FiExternalLink, FiClock } from "react-icons/fi";
import { Button } from "../styles/Button";

const Card = () => {
  const allAmazonProducts = useMemo(
    () => [
      {
        id: 1,
        title: "Wireless Earbuds",
        description: "Premium sound quality with noise cancellation feature",
        image: "https://m.media-amazon.com/images/I/411NxOSWI5L._AC_SX569_.jpg",
        link: "https://www.amazon.com/All-new-Echo-Buds-2023-Release-True-Wireless-Earbuds/dp/B09JVG3TWX/ref=sr_1_1_ffob_sspa?crid=1YQUXVACW2C3R&dib=eyJ2IjoiMSJ9.I3H9EQhtqTErx_GPX0Eim3LwP-1WcNyiHdh3myi3XIqdY9IWg1UGPoG07l_7DqVsvrmqvk29IslgNDztXBIYbSAERVqcC3nnO-l4hQ3tgiNtviZ646KmRP9FKs24xEMGCWz35FbqHOyukZt7xuSmEb2qEo1wiYU0czqx0se5_DAQhUWvKK3wU-s144TlsU2MVcOW8KzNaNevBkpVBN6h67UrgaZPiPA5LHzoJRmvOfM._qPtpA6pYUrpX3DQIS7f_5HEsdaVe23mf8DQryuth5Y&dib_tag=se&keywords=Wireless%2BEarbuds&qid=1748413219&sprefix=wireless%2Bearbuds%2Caps%2C367&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1",
      },
      {
        id: 2,
        title: "Smart Watch",
        description: "Track your fitness and stay connected with notifications",
        image: "https://m.media-amazon.com/images/I/71QA9CUvpzL.__AC_SX300_SY300_QL70_FMwebp_.jpg",
        link: "https://www.amazon.com/Fitness-Function-Touchscreen-Waterproof-Compatible/dp/B0F3DDDM9D/ref=sr_1_3?crid=2DTWW07AI5VWT&dib=eyJ2IjoiMSJ9.ZawZsnHOZWdeJsaT8LuA_jciVaSVAvPslwgD11IEKzNj7DTLWyi1Wgz2oENGvug1l1RgJutLHkgFp8ycUf1l_1TRoWn6pU6XHAMGTL99WU-1YxKkHZ5EYe4sbxTk37DuXbacSymZ-3FNp2zSAiiL5XOcLnvnyFw4c6LCaYMzG3w78PG1_Jywtwbnyc8svfRoSaUTjgNhumPWNG-TqKRCINzNrXe0XKplQCDMF2BuyLA.gSx36ZD-I9VmqjqDXl4u1qtGYv-ekZhikpWdWkORUfs&dib_tag=se&keywords=Smart%2BWatch&qid=1748413305&sprefix=smart%2Bwatch%2Caps%2C314&sr=8-3&th=1",
      },
      {
        id: 3,
        title: "Bluetooth Speaker",
        description: "Portable waterproof speaker with 20hrs battery life",
        image: "https://m.media-amazon.com/images/I/81l7mB5LhsL.__AC_SX300_SY300_QL70_FMwebp_.jpg",
        link: "https://www.amazon.com/Bluetooth-Waterproof-Playtime-Portable-Electronic/dp/B0BRKPVZB4/ref=sr_1_3?crid=3USENT8NAZH66&dib=eyJ2IjoiMSJ9.v9legbHuKwrqlntpkJhUOvFamTqsNMStagwMkIDJi7JGQCu8qq1HNu-43kTXv2g8_q2kqPBfvMcT85n5dX5J_kkQulgHEPNSpqv2MI20l4zhvua-5MKpl68-L2-9YFJFWrKZSV6eD0R3EOK6NkZlqgNJ40MLA-xJJKmF3y5HnPb35QVcYAnlnSMIpV0qSkf09IrjJfCwqmG1rhlFEF--s-RSRRch-vtpRKFSImWLfng.oiSLZ0ugMbfew59gVzK2A4BWPohGLohTLSXwLjfdHso&dib_tag=se&keywords=Bluetooth%2BSpeaker&qid=1748413364&sprefix=bluetooth%2Bspeaker%2Caps%2C365&sr=8-3&th=1",
      },
      {
        id: 4,
        title: "Wireless Handsfree Headset",
        description: "Water-resistant with USB charging port",
        image: "https://m.media-amazon.com/images/I/51Nvb4Dvu+L._AC_SX425_.jpg",
        link: "https://www.amazon.com/New-bee-Bluetooth-Cancelling-Headsetcase/dp/B07FMSJZ3R/ref=sr_1_9?crid=1P2EWFTI9ETST&dib=eyJ2IjoiMSJ9.0HdC_lqYxd4UtyYsmkeoMDPNFcbDi-xbdGq0YH40ClYFaFmcg094XHLfajnZcffu-y9A0ikuaK_iyCdvpR_l9NbWwaXmwDSVQ3U5mKLehE94Ep2BTXGImsknMMsLkCMVImN1B6JfbtkdnAEnc4hoc1Xu7tlb2aXJricaFeYPDZILMpwDgY7k2ETXqrKbFQOimNsj04x2vXCIaikPLSFwxaLer-QVnoQ3mg-WJOKK0us.hWff_oGGZWGttJ999kquktWg6c_BTt1iSsoaSH-XCBM&dib_tag=se&keywords=Bluetooth&qid=1748413502&sprefix=bluetooth%2Bspeaker%2Caps%2C4550&sr=8-9&th=1",
      },
      {
        id: 5,
        title: "Electric Kettle",
        description: "Fast-boiling 1.7L with auto shut-off",
        image: "https://m.media-amazon.com/images/I/712P2ppNcLL._AC_SY879_.jpg",
        link: "https://www.amazon.com/COMFEE-Electric-Stainless-Interior-Protection/dp/B0DZ6M2V1V/ref=sr_1_3_sspa?crid=2LO93P6ERHWCK&dib=eyJ2IjoiMSJ9.Zn3Ztsdh2H_fBtVDxnArSKMKl9kUURSFkO10Sl6AViE9iXCyPP6FzsY_7jVfe7Jcw5h1VKKCe9dL9xP_oY6jWe3ZxHUnr_85PN6orIOVbXyOlJD0TB4ZFFMhl2Z1GabyG705YJ02Kiq2m2QPlRTTOieLrH8GfbvKhnrV8UQ0TCwtwoRoWQ3qautHMYsXyzvCCwuyBCQw0CCFjzRSb0Cms5oxM3J4fmTLjrItBTkfhaoD37IaOLw7xEA2xY6JqZ4MpUv2DHL24frDt5dU8DDotdA_gfB20uRlV9bBw7U_nyI.xClGehsDZMpWgl50ui-jWhnWDy90pGG6WUW5OYAPoF0&dib_tag=se&keywords=Electric%2BKettle&qid=1748413645&sprefix=electric%2Bkettle%2Caps%2C604&sr=8-3-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1",
      },
      {
        id: 6,
        title: "Fitness Tracker",
        description: "Heart rate monitor with 14-day battery",
        image: "https://m.media-amazon.com/images/I/41Jm9ITCFCL.__AC_SX300_SY300_QL70_FMwebp_.jpg",
        link: "https://www.amazon.com/Fitness-Waterproof-1-10AMOLED-Activity-Trackers/dp/B0DNXQHQFQ/ref=sr_1_4?crid=27LE14PJ0BS2I&dib=eyJ2IjoiMSJ9.y1-RD6oSvvlr7DQVIdCYJOH9986wEHWw7dnukxgWlz5o2xfcHBF5vxe9vSC3kQcPD6e_8pk0N9G8ebNa-4hcnl7sGPuqehrdyxQMN3Lc583Ndhd0YhT9SphDxKS84i1c8bn6Rpj0_qv_j5rY492w1RO1DFP_RrrSUMz-WXuok0RKfIC5NBGehDCJ29xOkGC0lC7oXqAF9t_2sGqxnTUpnUgG-pRVQHiUVt_GAzCJwVc.dNRNRsP57YR_RvTF_CaPHulfNChxlCYHxn-qi84sF6c&dib_tag=se&keywords=fitness%2Btracker&qid=1748413785&sprefix=Fitness%2BTracker%2Caps%2C576&sr=8-4&th=1",
      },
      {
        id: 7,
        title: "Air Fryer",
        description: "5.8QT digital with 7 presets",
        image: "https://m.media-amazon.com/images/I/71Ld+1SBc5L._AC_SX679_.jpg",
        link: "https://www.amazon.com/Chefman-Air-Fryer-Technology-Touchscreen/dp/B0CNY1F31S/ref=sr_1_2_sspa?crid=2KINJ4NG4MYWA&dib=eyJ2IjoiMSJ9.-1WWjEEVFyiLi6snw-GSYpu-CER0C9IxTm1lGXjrZT2xPFayqIKBVTMJiqjatQITNcnc4QFb0U66NvVA2Bl15-Ir3HVCk8gBMRtNPgsXJBG7J4KD4_c9J0zNB9eZN29Iirg0vXAZjmgaf_Hk9LxkLgT1wkrl57xuVlqsv1lSglDpciRfFmsqtw1SAW6ZoMxHNmMqI8qgaCSn_7rTuKLWo2qIkPhmQEl4mf566Zc-4Pc._0HWhVSc0c7Pj0IyH10Y0gAZd8J5YDdq8q07-HfelUE&dib_tag=se&keywords=Air%2BFryer&qid=1748413847&sprefix=air%2Bfryer%2Caps%2C352&sr=8-2-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1",
      },
      {
        id: 8,
        title: "Wireless Charger",
        description: "15W fast charging pad for Qi devices",
        image: "https://m.media-amazon.com/images/I/615E2JtQuEL._AC_SX425_.jpg",
        link: "https://www.amazon.com/MagSafe-Magnetic-Wireless-Charging-Compatible/dp/B0DLP157QH/ref=sr_1_1_sspa?crid=3SDH8NI8RY0QU&dib=eyJ2IjoiMSJ9.nft9H3se3vfdc4Y_eKZ7l41rK01xSavMqgHEwa15AnxJFgJSHa-5fi4wzCjfrP1k7wzLLGpdD2hgKtjd1en_4Z9D8Hm0_DwLAUf2LgETC4zTQMzn5WJ4tYWLjCnpjNQQKUKNAOb_r_uqdgHjnvnCKXgMAwO2HA4rItUOWef45spgDEu1mR4wd_njNTMguWzWda69OpQUjfCv6j0TiPD9JlkYh7PneIwwcXq_eGPK1CE.zpCwd87af3dQPk7Si8jMjsggfljR27X9MUO3CBvdhiM&dib_tag=se&keywords=Wireless%2BCharger&qid=1748413904&sprefix=wireless%2Bcharger%2Caps%2C383&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1",
      },
      {
        id: 9,
        title: "Smart Watches for Women",
        description: "Fitness tracker with heart rate monitoring",
        image: "https://m.media-amazon.com/images/I/71FSGw72QpL._AC_SX425_.jpg",
        link: "https://www.amazon.com/KEEPONFIT-Waterproof-Activity-Compatible-Gray/dp/B0DDQ2L5XG/ref=sr_1_23?crid=18S2RWX50KCTC&dib=eyJ2IjoiMSJ9.ZawZsnHOZWdeJsaT8LuA_jciVaSVAvPslwgD11IEKzNj7DTLWyi1Wgz2oENGvug1l1RgJutLHkgFp8ycUf1l_1TRoWn6pU6XHAMGTL99WU-1YxKkHZ5EYe4sbxTk37DuXbacSymZ-3FNp2zSAiiL5XOcLnvnyFw4c6LCaYMzG3w78PG1_Jywtwbnyc8svfRoSaUTjgNhumPWNG-TqKRCINzNrXe0XKplQCDMF2BuyLA.gSx36ZD-I9VmqjqDXl4u1qtGYv-ekZhikpWdWkORUfs&dib_tag=se&keywords=smart%2Bwatch&qid=1748413987&sprefix=%2Caps%2C325&sr=8-23&th=1",
      },
    ],
    []
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 3) % allAmazonProducts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [allAmazonProducts.length]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const currentProducts = [0, 1, 2].map(
    (offset) => allAmazonProducts[(currentIndex + offset) % allAmazonProducts.length]
  );

  return (
    <Wrapper>
      <div className="container">
        <div className="top-row">
          <div>
            <span className="intro-data">Partner Spotlight</span>
            <h2 className="common-heading">Trending Picks</h2>
          </div>
          <div className="time-pill">
            <FiClock />
            <span>
              {currentDateTime.toLocaleDateString()} •{" "}
              {currentDateTime.toLocaleTimeString()}
            </span>
          </div>
        </div>

        <div className="products-grid">
          {currentProducts.map((product) => (
            <article className="pick-card" key={product.id}>
              <div className="img-well">
                <img src={product.image} alt={product.title} loading="lazy" />
              </div>
              <div className="pick-body">
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <a
                  href={product.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pick-link"
                >
                  <Button className="pick-btn">
                    Shop Now <FiExternalLink />
                  </Button>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="dots-row">
          {[0, 3, 6].map((idx) => (
            <button
              key={idx}
              type="button"
              className={`dot ${currentIndex === idx ? "active" : ""}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Show slide ${idx / 3 + 1}`}
            />
          ))}
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding: 6.4rem 0 4rem;
  background: #f8fafc;

  .top-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 2rem;
    flex-wrap: wrap;
    margin-bottom: 3.6rem;
  }

  .time-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    padding: 0.9rem 1.6rem;
    border-radius: 999px;
    background: #fff;
    border: 1px solid #e2e8f0;
    color: ${({ theme }) => theme.colors.muted};
    font-size: 1.35rem;
    font-weight: 600;
    box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
  }

  .products-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.6rem;
  }

  .pick-card {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 2rem;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform 0.25s ease, box-shadow 0.25s ease,
      border-color 0.25s ease;

    &:hover {
      transform: translateY(-5px);
      border-color: #bae6fd;
      box-shadow: 0 16px 34px rgba(11, 31, 58, 0.09);

      .img-well img {
        transform: scale(1.06);
      }
    }
  }

  .img-well {
    height: 22rem;
    padding: 2rem;
    background: #f8fafc;
    display: flex;
    align-items: center;
    justify-content: center;
    border-bottom: 1px solid #f1f5f9;

    img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
      transition: transform 0.3s ease;
    }
  }

  .pick-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 2.2rem;

    h3 {
      font-size: 1.85rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.navy};
      margin-bottom: 0.8rem;
    }

    p {
      font-size: 1.45rem;
      color: ${({ theme }) => theme.colors.muted};
      margin-bottom: 2rem;
      flex: 1;
    }

    .pick-link {
      align-self: flex-start;
    }
  }

  .dots-row {
    display: flex;
    justify-content: center;
    gap: 0.8rem;
    margin-top: 2.8rem;

    .dot {
      width: 1rem;
      height: 1rem;
      border-radius: 999px;
      border: none;
      background: #cbd5e1;
      cursor: pointer;
      transition: all 0.25s ease;

      &.active {
        width: 2.8rem;
        background: ${({ theme }) => theme.colors.gradient};
      }
    }
  }

  @media (max-width: 1023px) {
    .products-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 2rem;
    }
  }

  @media (max-width: 699px) {
    padding: 4.4rem 0 2.4rem;

    .top-row {
      flex-direction: column;
      align-items: flex-start;
    }

    .products-grid {
      grid-template-columns: 1fr;
      gap: 1.8rem;
    }

    .pick-body .pick-link,
    .pick-body .pick-btn {
      width: 100%;
    }
  }
`;

export default Card;
