import React from 'react';
import { AiOutlineSafety, AiOutlineThunderbolt, AiOutlineEnvironment } from 'react-icons/ai';

const Features = () => {
  const features = [
    {
      icon: <AiOutlineEnvironment />,
      title: '100% Ecológico',
      desc: 'Productos sostenibles que cuidan el planeta.'
    },
    {
      icon: <AiOutlineSafety />,
      title: 'Pago Seguro',
      desc: 'Tus transacciones están protegidas al 100%.'
    },
    {
      icon: <AiOutlineThunderbolt />,
      title: 'Envío Rápido',
      desc: 'Recibe tus productos en tiempo récord.'
    }
  ];

  return (
    <div className="features-container">
      {features.map((feature, index) => (
        <div key={index} className="feature-card">
          <div className="feature-icon">{feature.icon}</div>
          <h3 className="feature-title">{feature.title}</h3>
          <p className="feature-desc">{feature.desc}</p>
        </div>
      ))}
    </div>
  );
};

export default Features;
