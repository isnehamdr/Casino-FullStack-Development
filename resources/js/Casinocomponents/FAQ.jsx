// import React, { useState, useEffect } from 'react';

// const FAQSection = () => {
//   const [activeIndices, setActiveIndices] = useState([]);
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const checkMobile = () => {
//       setIsMobile(window.innerWidth < 1024);
//     };
    
//     checkMobile();
//     window.addEventListener('resize', checkMobile);
    
//     return () => window.removeEventListener('resize', checkMobile);
//   }, []);

//   const toggleAccordion = (index) => {
//     setActiveIndices(prev => 
//       prev.includes(index) 
//         ? prev.filter(i => i !== index) 
//         : [...prev, index]
//     );
//   };

//   const faqs = [
//     {
//       question: "What casino games are available at Napoleons?",
//       answer: "Casinos PrideCasinos offer a variety of classic casino games, including American Roulette, Blackjack, Three Card Poker, Electronic Roulette, and much more!"
//     },
//     {
//       question: "Are there age restrictions for entry?",
//       answer: "Yes, only individuals aged 18 and above are allowed. If you appear to be under 25, a valid photo ID is required."
//     },
//     {
//       question: "Are there vegetarian and vegan options on the menu?",
//       answer: "Yes, Casinos PrideCasino caters to a diverse range of dietary preferences, including options for vegetarian and vegan dining."
//     },
//     {
//       question: "Are there any special offers for dining at the restaurant?",
//       answer: "Yes, Casinos Prideoffers special dining deals! Our Dine in Style package includes an arrival drink, a 3-course dinner, and a bet* for the gaming floor. Members can also enjoy a free birthday meal with this package!\n\n*Terms and conditions apply."
//     },
//     {
//       question: "How can I become a member of Casinos PrideCasino?",
//       answer: "Membership is free and easy to sign up for at your nearest branch - just bring a valid form of ID. As a member, you'll enjoy exclusive offers, including dining perks and special promotions."
//     },
//     {
//       question: "Can I enjoy late-night dining at Casinos PrideCasino?",
//       answer: "Yes, Casinos Prideis known for late-night dining, with a menu available until the small hours. This includes a variety of dishes, from famous burgers to classic fish and chips."
//     }
//   ];

//   // Arrow icon component
//   const ArrowIcon = ({ isOpen }) => (
//     <svg 
//       xmlns="http://www.w3.org/2000/svg" 
//       viewBox="0 0 30 30" 
//       width="30" 
//       height="30"
//       className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
//     >
//       <path 
//         className="fill-[#CCAB8A] stroke-[#CCAB8A]" 
//         strokeMiterlimit="10" 
//         d="M23.6 14.2c-.8-.7-1.5-1.4-2.3-2.1-.7-.6-1.4-1.3-2.1-1.9-.4-.3-.4-.7-.2-1 .2-.3.7-.4 1-.1.5.4 1 .9 1.5 1.3 1.5 1.3 2.9 2.7 4.4 4 .1.1.2.2.3.4.1.4 0 .6-.3.9-.6.5-1.2 1.1-1.7 1.6-1.3 1.2-2.6 2.4-4 3.6-.2.1-.4.2-.8.1-.6-.2-.7-.8-.2-1.2.6-.5 1.2-1.1 1.8-1.6.9-.8 1.7-1.6 2.6-2.3 0 0 .1 0 .1-.1-.1-.1-.2 0-.2 0H5.2c-.2 0-.4 0-.6-.2-.2-.2-.3-.5-.2-.8.1-.3.4-.5.7-.5h18.3c.1-.1.1-.1.2-.1z"
//       />
//     </svg>
//   );

//   return (
//     <section className="px-4 sm:px-8 md:px-16 py-8 md:py-12 bg-gray-50">
//       <div className="max-w-7xl mx-auto">
//         <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-16">
          
//           {/* Left Side - FAQ Content */}
//           <div className="w-full lg:w-1/2">
//             <h3 
//               className="text-[#c0392b] font-bold text-3xl sm:text-4xl text-left mb-6 md:mb-8"
//               style={{ marginTop: '0', marginBottom: '30px' }}
//             >
//               Frequently Asked Questions
//             </h3>
            
//             <div className="faq-container">
//               {faqs.map((faq, index) => (
//                 <div 
//                   key={index} 
//                   className={`border-b border-gray-200 ${!activeIndices.includes(index) ? 'closed' : ''}`}
//                 >
//                   <div 
//                     className="cursor-pointer flex justify-between items-center gap-3 sm:gap-4 py-4 sm:py-6 md:py-8 group"
//                     onClick={() => toggleAccordion(index)}
//                   >
//                     <h5 
//                       className="text-[#222222] text-base sm:text-lg md:text-xl font-normal group-hover:text-[#c0392b] transition-colors duration-300 pr-2 sm:pr-4"
//                     >
//                       {faq.question}
//                     </h5>
//                     <span className="flex-shrink-0">
//                       <ArrowIcon isOpen={activeIndices.includes(index)} />
//                     </span>
//                   </div>
                  
//                   <div 
//                     className={`overflow-hidden transition-all duration-300 ease-in-out ${
//                       activeIndices.includes(index) 
//                         ? 'max-h-[500px] opacity-100 mb-4 sm:mb-6' 
//                         : 'max-h-0 opacity-0'
//                     }`}
//                   >
//                     <div className="text-gray-700 text-sm sm:text-base pb-3 sm:pb-4 leading-relaxed whitespace-pre-line">
//                       {faq.answer}
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Right Side - Background Image with Overlay */}
//           <div className="w-full lg:w-1/2 min-h-[400px] lg:min-h-full">
//             <div 
//               className="relative w-full h-full min-h-[400px] lg:min-h-[600px]  overflow-hidden "
//             >
//               {/* Background Image Container */}
//               <div 
//                 className="absolute inset-0 bg-fixed bg-cover bg-center bg-no-repeat"
//                 style={{
//                   backgroundImage: `url('/images/stack1.avif')`,
//                   backgroundAttachment: isMobile ? 'scroll' : 'fixed'
//                 }}
//               />
              
//               {/* Overlay for better text readability */}
//               {/* <div className="absolute inset-0 bg-black bg-opacity-30" /> */}
              
             
//             </div>
//           </div>
//         </div>
//       </div>
      
//       {/* Custom CSS for fixed background on desktop */}
//       <style jsx>{`
//         @media (min-width: 1024px) {
//           .bg-fixed {
//             background-attachment: fixed !important;
//           }
//         }
        
//         @media (max-width: 1023px) {
//           .bg-fixed {
//             background-attachment: scroll !important;
//           }
//         }
//       `}</style>
//     </section>
//   );
// };

// export default FAQSection;


import React, { useState, useEffect } from 'react';

const FAQSection = () => {
  const [activeIndices, setActiveIndices] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleAccordion = (index) => {
    setActiveIndices(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index) 
        : [...prev, index]
    );
  };

  const faqs = [
    {
      question: "What casino games are available at Casino Pride?",
      answer: "Casinos Pride offer a variety of classic casino games, including American Roulette, Blackjack, Three Card Poker, Electronic Roulette, and much more!"
    },
    {
      question: "Are there age restrictions for entry?",
      answer: "Yes, only individuals aged 18 and above are allowed. If you appear to be under 25, a valid photo ID is required."
    },
    {
      question: "Are there vegetarian and vegan options on the menu?",
      answer: "Yes, Casino Pride Casino caters to a diverse range of dietary preferences, including options for vegetarian and vegan dining."
    },
    {
      question: "Are there any special offers for dining at the restaurant?",
      answer: "Yes, Casino Pride offers special dining deals! Our Dine in Style package includes an arrival drink, a 3-course dinner, and a bet* for the gaming floor. Members can also enjoy a free birthday meal with this package!"
    },
    {
      question: "How can I become a member of Casino Pride?",
      answer: "Membership is free and easy to sign up for at your nearest branch - just bring a valid form of ID. As a member, you'll enjoy exclusive offers, including dining perks and special promotions."
    },
    {
      question: "Can I enjoy late-night dining at Casino Pride?",
      answer: "Yes, Casinos Prideis known for late-night dining, with a menu available until the small hours. This includes a variety of dishes, from famous burgers to classic fish and chips."
    }
  ];

  // Arrow icon component
  const ArrowIcon = ({ isOpen }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 30 30" 
      width="30" 
      height="30"
      className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
    >
      <path 
        className="fill-[#CCAB8A] stroke-[#CCAB8A]" 
        strokeMiterlimit="10" 
        d="M23.6 14.2c-.8-.7-1.5-1.4-2.3-2.1-.7-.6-1.4-1.3-2.1-1.9-.4-.3-.4-.7-.2-1 .2-.3.7-.4 1-.1.5.4 1 .9 1.5 1.3 1.5 1.3 2.9 2.7 4.4 4 .1.1.2.2.3.4.1.4 0 .6-.3.9-.6.5-1.2 1.1-1.7 1.6-1.3 1.2-2.6 2.4-4 3.6-.2.1-.4.2-.8.1-.6-.2-.7-.8-.2-1.2.6-.5 1.2-1.1 1.8-1.6.9-.8 1.7-1.6 2.6-2.3 0 0 .1 0 .1-.1-.1-.1-.2 0-.2 0H5.2c-.2 0-.4 0-.6-.2-.2-.2-.3-.5-.2-.8.1-.3.4-.5.7-.5h18.3c.1-.1.1-.1.2-.1z"
      />
    </svg>
  );

  return (
    <section className="px-4  md:px-24 py-12 md:py-24 bg-gray-50">
      <div className="">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-16">
          
          {/* Left Side - FAQ Content */}
          <div className="w-full lg:w-1/2">
            <h3 
              className="text-[#c0392b] font-bold text-3xl sm:text-4xl text-left mb-6 md:mb-8"
              style={{ marginTop: '0', marginBottom: '30px' }}
            >
              Frequently Asked Questions
            </h3>
            
            <div className="faq-container">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className={`border-b border-gray-200 ${!activeIndices.includes(index) ? 'closed' : ''}`}
                >
                  <div 
                    className="cursor-pointer flex justify-between items-center gap-3 sm:gap-4 py-4 sm:py-5 md:py-6 group"
                    onClick={() => toggleAccordion(index)}
                  >
                    <h5 
                      className="text-[#222222] text-base sm:text-lg md:text-xl font-normal group-hover:text-[#c0392b] transition-colors duration-300 pr-2 sm:pr-4"
                    >
                      {faq.question}
                    </h5>
                    <span className="flex-shrink-0">
                      <ArrowIcon isOpen={activeIndices.includes(index)} />
                    </span>
                  </div>
                  
                  <div 
                    className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      activeIndices.includes(index) 
                        ? 'max-h-[500px] opacity-100 mb-2 sm:mb-3' 
                        : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="text-gray-700 text-sm sm:text-base pb-2 sm:pb-3 leading-relaxed whitespace-pre-line">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Background Image with Overlay */}
          <div className="w-full lg:w-1/2 min-h-[400px] lg:min-h-full">
            <div 
              className="relative w-full h-full min-h-[400px] lg:min-h-[600px] overflow-hidden"
            >
              {/* Background Image Container */}
              <div 
                className="absolute inset-0 bg-fixed bg-cover bg-center bg-no-repeat"
                style={{
                  backgroundImage: `url('/images/stack1.avif')`,
                  backgroundAttachment: isMobile ? 'scroll' : 'fixed'
                }}
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Custom CSS for fixed background on desktop */}
      <style jsx>{`
        @media (min-width: 1024px) {
          .bg-fixed {
            background-attachment: fixed !important;
          }
        }
        
        @media (max-width: 1023px) {
          .bg-fixed {
            background-attachment: scroll !important;
          }
        }
      `}</style>
    </section>
  );
};

export default FAQSection;