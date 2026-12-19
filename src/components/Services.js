import styled from "styled-components";
import { TbTruckDelivery } from "react-icons/tb";
import { MdSecurity } from "react-icons/md";
import { GiReceiveMoney } from "react-icons/gi";
import { RiSecurePaymentLine } from "react-icons/ri";

const serviceItems = [
  {
    icon: <TbTruckDelivery />,
    title: "Super Fast & Free Delivery",
    desc: "Quick doorstep delivery on every order with live tracking updates.",
    accent: "sky",
  },
  {
    icon: <MdSecurity />,
    title: "Non-contact Shipping",
    desc: "Sanitized, safe packaging handed over with zero contact hassle.",
    accent: "emerald",
  },
  {
    icon: <GiReceiveMoney />,
    title: "Money-back Guaranteed",
    desc: "30-day easy returns and instant refunds if you aren't satisfied.",
    accent: "amber",
  },
  {
    icon: <RiSecurePaymentLine />,
    title: "Super Secure Payment",
    desc: "256-bit SSL encrypted checkout supporting UPI, cards & wallets.",
    accent: "navy",
  },
];

const Services = () => {
  return (
    <Wrapper>
      <div className="container">
        <div className="section-center">
          <span className="intro-data">Why Choose Us</span>
          <h2 className="common-heading">Built Around Convenience & Trust</h2>
        </div>

        <div className="services-grid">
          {serviceItems.map((item, idx) => (
            <div key={idx} className="service-card">
              <div className={`icon-wrap ${item.accent}`}>{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Wrapper>
  );
};

const Wrapper = styled.section`
  padding: 7.2rem 0;
  background: #ffffff;
  border-top: 1px solid #f1f5f9;
  border-bottom: 1px solid #f1f5f9;

  .section-center {
    text-align: center;
    max-width: 60rem;
    margin: 0 auto 4.4rem;
  }

  .services-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 2.4rem;
  }

  .service-card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 2rem;
    padding: 3rem 2.4rem;
    text-align: left;
    transition: transform 0.25s ease, box-shadow 0.25s ease,
      border-color 0.25s ease, background 0.25s ease;

    &:hover {
      background: #ffffff;
      border-color: #bae6fd;
      transform: translateY(-5px);
      box-shadow: 0 14px 30px rgba(11, 31, 58, 0.08);
    }

    h3 {
      font-size: 1.75rem;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.navy};
      margin: 1.8rem 0 0.8rem;
    }

    p {
      font-size: 1.45rem;
      color: ${({ theme }) => theme.colors.muted};
      line-height: 1.6;
      margin: 0;
    }
  }

  .icon-wrap {
    width: 5.8rem;
    height: 5.8rem;
    border-radius: 1.6rem;
    display: grid;
    place-items: center;
    font-size: 2.8rem;

    &.sky {
      background: #e0f2fe;
      color: #0284c7;
    }
    &.emerald {
      background: #ecfdf5;
      color: #059669;
    }
    &.amber {
      background: #fef3c7;
      color: #d97706;
    }
    &.navy {
      background: #e2e8f0;
      color: #0b1f3a;
    }
  }

  /* Tablet: 700px - 1023px */
  @media (max-width: 1023px) {
    padding: 5.6rem 0;

    .services-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 2rem;
    }
  }

  /* Mobile: 300px - 699px */
  @media (max-width: 699px) {
    padding: 4.4rem 0;

    .section-center {
      margin-bottom: 3rem;
    }

    .services-grid {
      grid-template-columns: 1fr;
      gap: 1.6rem;
    }

    .service-card {
      padding: 2.2rem 2rem;
    }
  }
`;

export default Services;
