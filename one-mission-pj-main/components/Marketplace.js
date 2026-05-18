'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, CheckCircle2, AlertCircle, ArrowRight, RotateCcw } from 'lucide-react';
import componentsData from '../data/componentsData.json';
import WindowsSimulator from './WindowsSimulator';

const MISSIONS_LIST = [
    {
        title: "Home Office Setup",
        title_vn: "Máy Văn Phòng Cơ Bản",
        desc: "Build a reliable, compact, and energy-efficient PC for word processing and lightweight browsing.",
        desc_vn: "Lắp ráp một cỗ máy ổn định, nhỏ gọn, tiết kiệm điện để soạn thảo văn bản và lướt web nhẹ nhàng.",
        budget: 10000000,
        targets: { category: "Office", maxBudget: 10000000 }
    },
    {
        title: "Esports Gamer",
        title_vn: "Game Thủ Tập Sự",
        desc: "Assemble a competitive gaming rig capable of high framerates in 1080p for games like CS:GO and Valorant.",
        desc_vn: "Ráp một bộ PC chiến game Thể thao điện tử với FPS cao ở độ phân giải 1080p.",
        budget: 20000000,
        targets: { category: "1080p Gaming" }
    },
    {
        title: "Deep Learning Machine",
        title_vn: "Cỗ Máy Trí Tuệ Nhân Tạo",
        desc: "Build a stable machine for AI/Deep Learning models with maximum processing power and VRAM.",
        desc_vn: "Xây dựng một cỗ máy ổn định để đào tạo các mô hình AI/Deep Learning kết hợp xử lý dữ liệu nặng.",
        budget: 60000000,
        targets: { category: "AI", minPower: 850 }
    },
    {
        title: "4K Content Creator",
        title_vn: "Dựng Phim 4K Chuyên Nghiệp",
        desc: "Construct a powerhouse workstation for 4K video editing, heavy multitasking, and rendering.",
        desc_vn: "Lắp ráp một máy trạm hiệu năng cao để edit video 4K, đa nhiệm nặng và render đồ họa 3D.",
        budget: 50000000,
        targets: { category: "Workstation", minPower: 750 }
    },
    {
        title: "Budget Student PC",
        title_vn: "PC Sinh Viên Tiết Kiệm",
        desc: "A very tight budget build for students doing basic assignments and online classes.",
        desc_vn: "Một bộ máy với ngân sách cực kỳ eo hẹp dành cho học sinh sinh viên học tập online.",
        budget: 8000000,
        targets: { category: "Budget" }
    }
];

const Marketplace = ({ lang = 'en', onCheckout, onCancel }) => {
    const [mission] = useState(() => MISSIONS_LIST[Math.floor(Math.random() * MISSIONS_LIST.length)]);
    const [cart, setCart] = useState([]);
    const [budget, setBudget] = useState(mission.budget);
    const [activeTab, setActiveTab] = useState('CPU');
    const [errorMsg, setErrorMsg] = useState("");
    const [showWindows, setShowWindows] = useState(false);

    const categories = ['CPU', 'Mainboard', 'RAM', 'GPU', 'PSU', 'Storage', 'Cooler'];
    const categoryLabels = {
        'CPU': lang === 'en' ? 'CPU' : 'Bộ vi xử lý',
        'Mainboard': lang === 'en' ? 'Mainboard' : 'Bo mạch chủ',
        'RAM': lang === 'en' ? 'RAM' : 'Bộ nhớ RAM',
        'GPU': lang === 'en' ? 'GPU' : 'Card đồ họa',
        'PSU': lang === 'en' ? 'PSU' : 'Nguồn điện',
        'Storage': lang === 'en' ? 'Storage' : 'Ổ cứng',
        'Cooler': lang === 'en' ? 'Cooler' : 'Tản nhiệt'
    };

    const filteredProducts = useMemo(() => {
        return componentsData.filter(item => item.type === activeTab);
    }, [activeTab]);

    const validateCompat = (item) => {
        let err = null;
        if (item.type === 'Mainboard') {
            const cpu = cart.find(c => c.type === 'CPU');
            if (cpu && cpu.socket !== item.socket) {
                err = lang === 'en'
                    ? `Incompatible! CPU is ${cpu.socket} but Mainboard is ${item.socket}`
                    : `Không tương thích! CPU dùng Socket ${cpu.socket} nhưng Bo mạch dùng Socket ${item.socket}`;
            }
        }
        if (item.type === 'CPU') {
            const mb = cart.find(c => c.type === 'Mainboard');
            if (mb && mb.socket !== item.socket) {
                err = lang === 'en'
                    ? `Incompatible! Mainboard is ${mb.socket} but CPU is ${item.socket}`
                    : `Không tương thích! Bo mạch dùng Socket ${mb.socket} nhưng CPU dùng Socket ${item.socket}`;
            }
        }
        if (item.type === 'RAM') {
            const mb = cart.find(c => c.type === 'Mainboard');
            if (mb && mb.ramType && mb.ramType !== item.ramType) {
                err = lang === 'en'
                    ? `Mainboard requires ${mb.ramType}, but you picked ${item.ramType}`
                    : `Bo mạch yêu cầu ${mb.ramType}, nhưng bạn chọn RAM loại ${item.ramType}`;
            }
        }
        return err;
    };

    const handleAddToCart = (product) => {
        if (cart.find(item => item.type === product.type)) {
            setErrorMsg(lang === 'en' ? `You already have a ${product.type} in cart.` : `Bạn đã có ${product.type} trong giỏ!`);
            return;
        }

        const compatError = validateCompat(product);
        if (compatError) {
            setErrorMsg(lang === 'en' ? compatError : 'Lỗi tương thích: Vui lòng kiểm tra lại linh kiện.');
            return;
        }

        if (budget - product.price < 0) {
            setErrorMsg(lang === 'en' ? 'Not enough budget!' : 'Không đủ ngân sách!');
            return;
        }

        setErrorMsg("");
        setCart(prev => [...prev, product]);
        setBudget(prev => prev - product.price);
    };

    const handleRemoveFromCart = (product) => {
        setCart(prev => prev.filter(c => c.id !== product.id));
        setBudget(prev => prev + product.price);
        setErrorMsg("");
    };

    const handleCheckout = () => {
        const required = ['CPU', 'Mainboard', 'RAM', 'PSU'];
        const missing = required.filter(req => !cart.some(c => c.type === req));

        if (missing.length > 0) {
            setErrorMsg(lang === 'en'
                ? `Missing essential components: ${missing.join(', ')}`
                : `Thiếu linh kiện thiết yếu: ${missing.join(', ')}`);
            return;
        }

        if (onCheckout) {
            onCheckout({ purchasedItems: cart, remainingBudget: budget, missionId: mission.title });
        } else {
            setShowWindows(true);
        }
    };

    if (showWindows) return <WindowsSimulator cart={cart} onExit={() => setShowWindows(false)} />;

    return (
        <div className="flex flex-col w-full max-w-[1400px] mx-auto gap-6 p-4 md:p-6 min-h-screen lg:h-[calc(100vh-80px)] overflow-hidden">
            {/* Mission Header - LMS Style */}
            <div className="bg-white rounded-[1.5rem] p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase tracking-widest">Active Mission</span>
                        <h2 className="text-xl md:text-2xl font-extrabold text-slate-800">
                            {lang === 'en' ? mission.title : mission.title_vn}
                        </h2>
                    </div>
                    <p className="text-slate-500 text-sm md:text-base max-w-2xl">{lang === 'en' ? mission.desc : mission.desc_vn}</p>
                </div>
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 min-w-[240px]">
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{lang === 'en' ? 'Remaining Budget' : 'Ngân sách còn lại'}</h3>
                    <div className={`text-2xl md:text-3xl font-black ${budget > 5000000 ? 'text-emerald-600' : (budget > 1000000 ? 'text-amber-500' : 'text-red-500')}`}>
                        {budget.toLocaleString()} <span className="text-sm font-medium opacity-70">VNĐ</span>
                    </div>
                </div>
            </div>

            {errorMsg && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl font-medium text-sm">
                    <AlertCircle size={20} />
                    {errorMsg}
                </motion.div>
            )}

            <div className="flex flex-col lg:flex-row gap-6 flex-1 min-h-0 overflow-hidden">
                {/* Product Catalog */}
                <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex-1 flex flex-col gap-6 min-h-0 overflow-hidden">
                    <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar-horizontal no-scrollbar">
                        {categories.map(cat => (
                            <button 
                                key={cat} 
                                onClick={() => setActiveTab(cat)} 
                                className={`px-6 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap border ${
                                    activeTab === cat 
                                    ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200' 
                                    : 'bg-white text-slate-500 border-slate-100 hover:border-blue-200 hover:text-blue-600'
                                }`}
                            >
                                {categoryLabels[cat]}
                            </button>
                        ))}
                    </div>

                    {/* FIXED SCROLL AREA */}
                    <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar pb-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
                            {filteredProducts.map(prod => {
                                const inCart = cart.some(c => c.id === prod.id);
                                return (
                                    <motion.div 
                                        key={prod.id}
                                        whileHover={!inCart ? { y: -5 } : {}}
                                        className={`group bg-white border-2 rounded-2xl p-5 flex flex-col gap-4 transition-all ${
                                            inCart 
                                            ? 'border-slate-100 opacity-60 grayscale' 
                                            : 'border-slate-50 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-50'
                                        }`}
                                    >
                                        <div className="flex justify-between items-start">
                                            <h4 className="font-bold text-slate-800 text-lg leading-tight group-hover:text-blue-600 transition-colors">{prod.name}</h4>
                                            {inCart && <CheckCircle2 size={20} className="text-emerald-500" />}
                                        </div>
                                        
                                        <div className="text-xl font-black text-blue-600">
                                            {prod.price.toLocaleString()} <span className="text-[10px] font-bold text-slate-400 uppercase">VNĐ</span>
                                        </div>
                                        
                                        <p className="text-xs text-slate-500 line-clamp-2 min-h-[32px]">{prod.desc}</p>

                                        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-50">
                                            {prod.socket && <span className="bg-slate-50 text-slate-500 text-[10px] px-2 py-1 rounded-md font-bold uppercase">Socket: {prod.socket}</span>}
                                            {prod.ramType && <span className="bg-slate-50 text-slate-500 text-[10px] px-2 py-1 rounded-md font-bold uppercase">RAM: {prod.ramType}</span>}
                                            {prod.power && <span className="bg-slate-50 text-slate-500 text-[10px] px-2 py-1 rounded-md font-bold uppercase">TDP: {prod.power}W</span>}
                                        </div>

                                        <button
                                            disabled={inCart}
                                            onClick={() => handleAddToCart(prod)}
                                            className={`w-100 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                                                inCart 
                                                ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                                                : 'bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white'
                                            }`}
                                        >
                                            {inCart ? (lang === 'en' ? 'In Inventory' : 'Đã chọn') : (lang === 'en' ? 'Add to Cart' : 'Chọn mua')}
                                        </button>
                                    </motion.div>
                                );
                            })}
                        </div>
                        {/* Extra padding at the bottom to ensure last row is visible */}
                        <div className="h-20" />
                    </div>
                </div>

                {/* Sidebar: CART - LMS Style */}
                <div className="bg-white rounded-[2rem] w-full lg:w-[380px] p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col gap-6 lg:h-full min-h-[400px]">
                    <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                        <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            <ShoppingCart size={20} className="text-blue-600" />
                            {lang === 'en' ? 'Inventory' : 'Giỏ linh kiện'}
                        </h3>
                        <span className="bg-blue-50 text-blue-600 text-xs font-black px-2.5 py-1 rounded-full">{cart.length}</span>
                    </div>

                    <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-3">
                        <AnimatePresence>
                            {cart.length === 0 && (
                                <div className="flex flex-col items-center justify-center py-12 text-slate-300 gap-3">
                                    <ShoppingCart size={48} strokeWidth={1} />
                                    <p className="text-sm font-medium">{lang === 'en' ? 'Your cart is empty.' : 'Chưa có linh kiện nào.'}</p>
                                </div>
                            )}
                            {cart.map(item => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="group flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-transparent hover:border-red-100 hover:bg-white transition-all"
                                >
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">{item.type}</span>
                                        <span className="text-sm font-bold text-slate-700 leading-tight">{item.name}</span>
                                        <span className="text-xs font-extrabold text-emerald-600 mt-1">{item.price.toLocaleString()} VNĐ</span>
                                    </div>
                                    <button 
                                        onClick={() => handleRemoveFromCart(item)} 
                                        className="w-8 h-8 flex items-center justify-center rounded-full bg-red-50 text-red-400 opacity-0 group-hover:opacity-100 hover:bg-red-500 hover:text-white transition-all"
                                    >
                                        <X size={14} />
                                    </button>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    <div className="flex flex-col gap-3 pt-6 border-t border-slate-50">
                        <button 
                            onClick={handleCheckout} 
                            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black text-base shadow-xl shadow-blue-200 hover:bg-blue-700 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                        >
                            {lang === 'en' ? 'Proceed to Lab' : 'Tới phòng lắp ráp'}
                            <ArrowRight size={20} />
                        </button>
                        <button 
                            onClick={onCancel} 
                            className="w-full py-3 bg-white text-slate-500 rounded-2xl font-bold text-sm border border-slate-200 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                        >
                            <RotateCcw size={16} />
                            {lang === 'en' ? 'Change Mission' : 'Thay đổi nhiệm vụ'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Marketplace;
