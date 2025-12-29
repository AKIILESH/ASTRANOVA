import React, { useState, useEffect } from 'react';
import { Calendar, Clock, CheckCircle, ArrowRight, Zap, Sparkles, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const PassesPage: React.FC = () => {
  const [timeRemaining, setTimeRemaining] = useState('Loading...');
  const [isExpired, setIsExpired] = useState(false);

  // Calculate time until Jan 11
  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const earlyBirdEnd = new Date('2026-01-11T23:59:59');
      
      // Check if early bird has ended
      if (now >= earlyBirdEnd) {
        setTimeRemaining('EXPIRED');
        setIsExpired(true);
        return 'EXPIRED';
      }
      
      const diff = earlyBirdEnd.getTime() - now.getTime();
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeRemaining(`${days}d ${hours}h ${minutes}m ${seconds}s`);
      return 'ACTIVE';
    };

    const timerStatus = calculateTime();
    
    // Only set interval if timer is still active
    let interval: NodeJS.Timeout;
    if (timerStatus !== 'EXPIRED') {
      interval = setInterval(calculateTime, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, []);

  const earlyBirdPasses = [
    { 
      id: 'pass1',
      name: 'Non-Tech Only', 
      price: '₹129', 
      standardPrice: '₹149',
      color: 'from-red-400 to-rose-400',
      gradient: 'bg-gradient-to-br from-red-400/20 to-rose-400/20',
      features: ['Non-Technical Events', 'Networking','Cash Prize & Vouchers'], 
      link: 'https://docs.google.com/forms/d/e/1FAIpQLSf4Pllm4DRKh0CM207xvGONvHKxAJB1jCG9ZkwXEAIVCI-LKg/viewform?usp=dialog' // REPLACE WITH REAL LINKS
    },
    { 
      id: 'pass2',
      name: 'Tech Only', 
      price: '₹189', 
      standardPrice: '₹229',
      color: 'from-red-500 to-pink-500',
      gradient: 'bg-gradient-to-br from-red-500/20 to-pink-500/20',
      features: ['Technical Events','Networking', 'Cash Prize & Vouchers'], 
      link: 'https://docs.google.com/forms/d/e/1FAIpQLSeJbYQjDAdFOt7eQNyG3gCEh0KJqQJtTsl48Dj8kMoFvdc8jA/viewform?usp=dialog' // REPLACE WITH REAL LINKS
    },
    { 
      id: 'pass3',
      name: 'Tech + Non-Tech', 
      price: '₹229', 
      standardPrice: '₹279',
      color: 'from-rose-600 to-red-600',
      gradient: 'bg-gradient-to-br from-rose-600/20 to-red-600/20',
      features: ['All Technical Events', 'All Non-Tech Events','Networking','Cash Prize'], 
      link: 'https://docs.google.com/forms/d/e/1FAIpQLSdXvS2x0pvmfeKpSazK_Lpygv6B0FXCnYLi6YFpHb2Qww1GXA/viewform?usp=dialog' // REPLACE WITH REAL LINKS
    },
    { 
      id: 'pass4',
      name: 'Golden Byte + Non-Tech', 
      price: '₹289', 
      standardPrice: '₹329',
      color: 'from-red-700 to-rose-700',
      gradient: 'bg-gradient-to-br from-red-700/20 to-rose-700/20',
      features: ['Golden Byte Events', 'Non-Tech Events', 'Cash Prize', 'Gold Coins'], 
      link: 'https://docs.google.com/forms/d/e/1FAIpQLSff_72VttSD7i1_sxbLUK8t1EKRdR7yLsKNa6SysKlmDkRJCA/viewform?usp=dialog' // REPLACE WITH REAL LINKS
    },
    { 
      id: 'pass5',
      name: 'All Access', 
      price: '₹329', 
      standardPrice: '₹379',
      color: 'from-red-800 to-rose-800',
      gradient: 'bg-gradient-to-br from-red-800/20 to-rose-800/20',
      features: ['All Events Excluding Seminar Package', 'Cash Prize & Gold Coin & Vouchers'], 
      link: 'https://docs.google.com/forms/d/e/1FAIpQLSfONBgRNAJD7nRrUcSnjFLtSBsQIEFKJzRv4YZBKFYt5QQ0EA/viewform?usp=dialog' // REPLACE WITH REAL LINKS
    },
    { 
      id: 'pass6',
      name: 'Seminar Package', 
      price: '₹349', 
      standardPrice: '₹399',
      color: 'from-red-800 to-rose-800',
      gradient: 'bg-gradient-to-br from-red-800/20 to-rose-800/20',
      features: ['Networking', '1 Webinar', '2 Seminars','1 Workshop'], 
      link: 'https://docs.google.com/forms/d/e/1FAIpQLSdwr3Cw_3zoifCZWHiG5uOVw5AIZ2AQ2-21qyCOXI8uDg8MoQ/viewform?usp=dialog' // REPLACE WITH REAL LINKS
    },
  ];

  const standardPasses = [
    { name: 'Non-Tech Only', price: '₹149', features: ['Non-Technical Events', 'Workshops Access', 'Networking'] },
    { name: 'Tech Only', price: '₹229', features: ['Technical Events', 'Hackathon Access', 'Tech Workshops'] },
    { name: 'Tech + Non-Tech', price: '₹279', features: ['All Technical Events', 'All Non-Tech Events', 'Workshops', 'Networking'] },
    { name: 'Golden Byte + Non-Tech', price: '₹329', features: ['Golden Byte Events', 'Non-Tech Events', 'Priority Access', 'Merchandise'] },
    { name: 'All Access', price: '₹379', features: ['All Events', 'VIP Access', 'Premium Merch', 'Food & Beverages', 'Backstage Pass'] },
    { name: 'Seminar Package', price: '₹399', features: ['All Events', 'VIP Access', 'Premium Merch', 'Food & Beverages', 'Backstage Pass'] },
  ];

  // ULTRA SIMPLE SOLUTION - Use Google Forms Short Links
  const handlePassClick = (link: string, passName: string) => {
    if (!isExpired) {
      console.log(`Opening: ${passName} - ${link}`);
      
      // Method that works on ALL iOS devices
      // Create a temporary anchor element and click it
      const tempLink = document.createElement('a');
      tempLink.href = link;
      tempLink.target = '_blank';
      tempLink.rel = 'noopener noreferrer';
      document.body.appendChild(tempLink);
      
      // Force click
      const clickEvent = new MouseEvent('click', {
        view: window,
        bubbles: true,
        cancelable: true
      });
      tempLink.dispatchEvent(clickEvent);
      
      document.body.removeChild(tempLink);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-red-500 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, Math.sin(i) * 20, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}

        {/* Large floating orbs */}
        <motion.div
          className="absolute w-96 h-96 bg-gradient-to-r from-red-900/10 to-rose-900/10 rounded-full blur-3xl"
          style={{ left: '10%', top: '20%' }}
          animate="animate"
        />
        <motion.div
          className="absolute w-96 h-96 bg-gradient-to-r from-rose-900/10 to-red-900/10 rounded-full blur-3xl"
          style={{ right: '10%', bottom: '20%' }}
          animate="animate"
        />
      </div>

      {/* Header */}
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-12"
        >
          <div className="inline-block mb-4">
            <Sparkles className="w-12 h-12 text-red-500 animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-red-400 via-rose-500 to-red-600 bg-clip-text text-transparent">
            EARLY BIRD PASSES
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Limited time offer! Grab your pass before the clock runs out
          </p>
        </motion.div>

        {/* Timer Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative mb-12"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-rose-500/20 blur-xl rounded-3xl"></div>
          <div className="relative p-8 bg-gradient-to-br from-gray-900/90 to-black/90 border border-red-900/50 rounded-3xl shadow-2xl">
            <div className="flex flex-col items-center justify-center gap-6">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${isExpired ? 'bg-gray-700' : 'bg-gradient-to-r from-red-600 to-rose-600'}`}>
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white">
                    {isExpired ? '⏰ OFFER EXPIRED' : '⏰ LIMITED TIME OFFER'}
                  </h3>
                  <p className={isExpired ? 'text-gray-400' : 'text-rose-200'}>
                    Early Bird {isExpired ? 'ended on' : 'ends on'} January 11, 2026
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-4">
                <div className={`flex items-center gap-2 px-6 py-3 rounded-2xl border ${isExpired ? 'bg-gray-800/50 border-gray-700/50' : 'bg-gradient-to-r from-red-900/50 to-rose-900/50 border-red-700/50'}`}>
                  <Clock className={`w-6 h-6 ${isExpired ? 'text-gray-400' : 'text-red-400'}`} />
                  <span className={`font-mono font-bold text-2xl ${isExpired ? 'text-gray-400' : 'text-white'}`}>
                    {timeRemaining}
                  </span>
                  {!isExpired && <span className="text-rose-300 ml-2">remaining</span>}
                </div>
                
                <div className="text-center">
                  <p className="text-red-300 text-sm">
                    <Calendar className="inline-block w-4 h-4 mr-2" />
                    After Jan 11, prices increase by 20-25%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Passes Grid - FIXED FOR iOS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
          {earlyBirdPasses.map((pass, index) => (
            <motion.div
              key={pass.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: 0.6 + (index * 0.1),
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: isExpired ? 1 : 1.05, 
                y: isExpired ? 0 : -10,
                transition: { duration: 0.3 }
              }}
              className={`group ${isExpired ? 'opacity-70' : ''}`}
            >
              {/* Glow effect */}
              {!isExpired && (
                <div className={`absolute inset-0 bg-gradient-to-r ${pass.color} opacity-0 group-hover:opacity-20 blur-xl rounded-2xl transition-opacity duration-500`}></div>
              )}
              
              <div className={`relative h-full ${pass.gradient} backdrop-blur-sm border ${isExpired ? 'border-gray-700/50' : 'border-red-800/30 group-hover:border-red-500'} rounded-2xl p-6 flex flex-col transition-all duration-500 ${!isExpired && 'group-hover:shadow-2xl group-hover:shadow-red-900/50'} overflow-hidden`}>
                
                {/* Animated background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-red-500 to-transparent rounded-full"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-rose-500 to-transparent rounded-full"></div>
                </div>

                {/* Price Badge */}
                <motion.div 
                  whileHover={{ rotate: isExpired ? 12 : 0, scale: isExpired ? 1 : 1.1 }}
                  className={`absolute -top-3 -right-3 px-4 py-2 bg-gradient-to-r ${isExpired ? 'from-gray-700 to-gray-800' : pass.color} text-white font-bold rounded-xl rotate-12 shadow-lg z-10 border border-white/20`}
                >
                  {pass.price}
                </motion.div>

                {/* Standard Price Comparison */}
                {!isExpired && (
                  <div className="absolute -top-2 left-2 px-3 py-1 bg-red-900/80 backdrop-blur-sm rounded-full border border-red-700/50">
                    <span className="text-xs text-rose-200 line-through">{pass.standardPrice}</span>
                  </div>
                )}

                {/* Pass Name */}
                <h3 className={`text-xl font-bold mb-4 transition-colors duration-300 relative z-10 ${isExpired ? 'text-gray-400' : 'text-white group-hover:text-red-300'}`}>
                  {pass.name}
                </h3>

                {/* Features List */}
                <ul className="space-y-3 flex-1 mb-6 relative z-10">
                  {pass.features.map((feature, idx) => (
                    <motion.li 
                      key={idx} 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + (index * 0.1) + (idx * 0.1) }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${isExpired ? 'text-gray-500' : 'text-red-500'}`} />
                      <span className={`text-sm ${isExpired ? 'text-gray-500' : 'text-gray-300'}`}>{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* SIMPLE BUTTON - iOS FIXED */}
                <button
                  onClick={() => handlePassClick(pass.link, pass.name)}
                  className={`relative z-10 w-full mt-auto py-3 text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:gap-3 transition-all duration-300 ${isExpired ? 'bg-gray-700 cursor-not-allowed' : 'bg-gradient-to-r from-red-700 to-rose-700 group-hover:shadow-lg group-hover:shadow-red-900/50 hover:from-red-600 hover:to-rose-600 active:scale-95'}`}
                  disabled={isExpired}
                >
                  {isExpired ? 'Offer Expired' : 'Get Early Bird'}
                  {!isExpired && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm rounded-2xl border border-red-900/50 p-6 mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-red-400" />
            <h3 className="text-2xl font-bold text-white text-center">💰 Price Comparison</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-full">
              <thead>
                <tr className="border-b border-red-900/50">
                  <th className="text-left py-4 px-4 text-white font-semibold">Pass Type</th>
                  <th className="text-center py-4 px-4 text-red-300 font-semibold">Early Bird</th>
                  <th className="text-center py-4 px-4 text-gray-400 font-semibold">Standard</th>
                  <th className="text-center py-4 px-4 text-green-400 font-semibold">You Save</th>
                </tr>
              </thead>
              <tbody>
                {earlyBirdPasses.map((pass, index) => {
                  const standard = standardPasses[index];
                  const earlyPrice = parseInt(pass.price.replace('₹', ''));
                  const standardPrice = parseInt(standard.price.replace('₹', ''));
                  const save = standardPrice - earlyPrice;
                  const savePercentage = Math.round((save / standardPrice) * 100);
                  
                  return (
                    <motion.tr 
                      key={pass.id} 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.1 + (index * 0.1) }}
                      className="border-b border-red-900/30 hover:bg-red-900/10 transition-colors duration-300"
                    >
                      <td className="py-4 px-4 font-medium text-white">{pass.name}</td>
                      <td className="py-4 px-4 text-center">
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-900/30 to-rose-900/30 text-red-300 rounded-xl font-bold border border-red-700/50">
                          {pass.price}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-gray-800/50 text-gray-400 rounded-xl font-bold border border-gray-700/50">
                          <span className="line-through">{standard.price}</span>
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-900/30 text-green-400 rounded-xl font-bold border border-green-700/50">
                          ₹{save}
                          <span className="text-xs bg-green-800/50 px-2 py-1 rounded-full">
                            {savePercentage}% OFF
                          </span>
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-center text-gray-400 text-sm mt-4">
            ⚡ Early Bird offers up to 15% discount on all passes!
          </p>
        </motion.div>

        {/* Warning Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="bg-gradient-to-r from-red-900/30 to-rose-900/30 backdrop-blur-sm rounded-2xl border border-red-800/50 p-8 mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className={`p-2 rounded-full ${isExpired ? 'bg-gray-700' : 'bg-red-600'}`}>
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              {isExpired ? '⚠️ Early Bird Ended' : '⚠️ Limited Time Only'}
            </h3>
          </div>
          <p className="text-center text-gray-300">
            {isExpired ? (
              <>
                Early Bird pricing has ended. Standard pricing is now in effect.
                <br />
                <span className="text-gray-400 mt-2 inline-block">Missed the early bird? Contact us for any special arrangements.</span>
              </>
            ) : (
              <>
                Early Bird pricing ends on <span className="font-bold text-red-400">January 11, 2026</span>. 
                After this date, all passes will automatically switch to standard pricing.
                <br />
                <span className="text-rose-200 mt-2 inline-block">Don't miss out on these exclusive rates!</span>
              </>
            )}
          </p>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="mt-12"
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center bg-gradient-to-r from-red-500 to-rose-500 bg-clip-text text-transparent">
            ❓ Frequently Asked Questions
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                q: 'What happens after Early Bird ends?',
                a: 'After Jan 11, all passes will switch to Standard pricing automatically. No exceptions!'
              },
              {
                q: 'Can I upgrade my pass later?',
                a: 'Yes, you can upgrade by paying the price difference between your current and desired pass.'
              },
              {
                q: 'Are passes refundable?',
                a: 'Passes are non-refundable but transferable with prior notification to organizers.'
              },
              {
                q: 'What does All Access include?',
                a: 'All Access includes every event, VIP privileges, premium merchandise, meals, and backstage access.'
              }
            ].map((faq, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.6 + (idx * 0.1) }}
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm rounded-xl p-6 border border-red-900/30 hover:border-red-700/50 transition-colors duration-300"
              >
                <h4 className="font-bold text-white mb-2 flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  {faq.q}
                </h4>
                <p className="text-gray-400 text-sm">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.8 }}
          className="mt-12 text-center text-gray-400 text-sm"
        >
          <p className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            Early Bird offer closes on <span className="font-bold text-red-400">January 11, 2026</span>
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </p>
          <p className="mt-2 text-gray-500">All prices are in Indian Rupees (₹). Payment gateway charges may apply.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default PassesPage;