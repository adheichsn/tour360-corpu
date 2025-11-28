/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export default function Viewer({ rooms = [], initialRoomId, otherRooms = [] }) {
    const hasRooms = rooms && rooms.length > 0;

    // --- STATE & REFS ---
    const defaultRoomId = hasRooms ? (initialRoomId || rooms[0].id) : null;

    const [currentRoomId, setCurrentRoomId] = useState(defaultRoomId);
    const currentRoom = hasRooms
        ? rooms.find((r) => r.id === currentRoomId) || rooms[0]
        : null;

    const [selected, setSelected] = useState(
        currentRoom ? currentRoom.gallery[0] : null
    );

    const [thumbs, setThumbs] = useState({});
    const thumbsRef = useRef({});
    thumbsRef.current = thumbs;

    const panoContainerRef = useRef(null);
    const panoInstanceRef = useRef(null);

    const [preloading, setPreloading] = useState(true);

    // PRELOAD SEMUA GAMBAR SAAT AWAL MOUNT
    useEffect(() => {
        if (typeof window === 'undefined') return;
        if (!rooms || rooms.length === 0) {
            setPreloading(false);
            return;
        }

        const urls = new Set();

        rooms.forEach((room) => {
            room.gallery.forEach((item) => {
                if (item.type === 'panorama' && item.src) {
                    urls.add(item.src);
                }
            });
        });

        if (urls.size === 0) {
            setPreloading(false);
            return;
        }

        let loaded = 0;
        const total = urls.size;

        urls.forEach((src) => {
            const img = new window.Image();
            img.crossOrigin = 'anonymous';
            img.onload = img.onerror = () => {
                loaded += 1;
                if (loaded === total) {
                    setPreloading(false);
                }
            };
            img.src = src;
        });
    }, [rooms]);

    // ganti foto utama kalau ruangan berubah
    useEffect(() => {
        if (!currentRoom) return;
        setSelected(currentRoom.gallery[0]);
    }, [currentRoomId, rooms]);

    // init pannellum
    useEffect(() => {
        if (!selected) return;
        if (typeof window === 'undefined') return;
        if (!window.pannellum) return;
        if (!panoContainerRef.current) return;

        if (panoInstanceRef.current && panoInstanceRef.current.destroy) {
            panoInstanceRef.current.destroy();
        }

        panoInstanceRef.current = window.pannellum.viewer(
            panoContainerRef.current,
            {
                type: 'equirectangular',
                panorama: selected.src,
                autoLoad: true,
                autoRotate: -5,
                autoRotateInactivityDelay: 0,
                autoRotateStopDelay: 0,
            }
        );
    }, [selected]);

    // generate thumbnail
    const generateThumbnailForItem = (item) => {
        if (!item || item.type !== 'panorama') return;
        if (thumbsRef.current[item.id]) return;
        if (typeof window === 'undefined') return;

        const img = new window.Image();
        img.crossOrigin = 'anonymous';

        img.src = item.src;

        img.onload = () => {
            const thumbW = 320;
            const thumbH = 200;
            const canvas = document.createElement('canvas');
            canvas.width = thumbW;
            canvas.height = thumbH;
            const ctx = canvas.getContext('2d');

            const srcW = img.width;
            const srcH = img.height;
            const srcAspect = srcW / srcH;
            const thumbAspect = thumbW / thumbH;

            let sx, sy, sWidth, sHeight;

            if (srcAspect > thumbAspect) {
                sHeight = srcH;
                sWidth = srcH * thumbAspect;
                sx = (srcW - sWidth) / 2;
                sy = 0;
            } else {
                sWidth = srcW;
                sHeight = srcW / thumbAspect;
                sx = 0;
                sy = (srcH - sHeight) / 2;
            }

            ctx.drawImage(img, sx, sy, sWidth, sHeight, 0, 0, thumbW, thumbH);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.8);

            setThumbs((prev) => ({ ...prev, [item.id]: dataUrl }));
        };

        img.onerror = (err) => {
            console.error('Gagal load gambar untuk thumbnail:', item.src, err);
        };
    };

    // generate thumbnail tiap ruangan aktif
    useEffect(() => {
        if (!currentRoom) return;
        currentRoom.gallery.forEach((item) => {
            if (!thumbsRef.current[item.id]) {
                generateThumbnailForItem(item);
            }
        });
    }, [currentRoomId, rooms]);

    // kalau masih preload → belum render viewer
    if (preloading) {
        return (
            <div className="pt-20 flex items-center justify-center">
                <div className="text-center space-y-2">
                    <p className="text-sm text-gray-700">
                        Mengunduh semua foto 360&deg;...
                    </p>
                    <p className="text-xs text-gray-400">Mohon tunggu sebentar</p>
                </div>
            </div>
        );
    }

    if (!hasRooms || !currentRoom || !selected) {
        return (
            <div className="text-center pt-20">
                Tidak ada data ruangan.
            </div>
        );
    }

    const sideItems = currentRoom.gallery.slice(1, 3);
    const thumbItems = currentRoom.gallery;

    return (
        <div className="pt-20">
            <div className="max-w-6xl mx-auto p-4 space-y-6">
                {/* JUDUL */}
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-semibold text-gray-900">
                        {currentRoom.name}
                    </h1>
                </div>

                {/* ATAS: kiri viewer, kanan 2 thumbnail */}
                <div className="grid gap-3 lg:grid-cols-12">
                    {/* KIRI: VIEWER 360 */}
                    <div className="relative lg:col-span-8 rounded-md overflow-hidden bg-black aspect-video lg:h-[420px]">
                        <div ref={panoContainerRef} className="absolute inset-0" />
                    </div>

                    {/* KANAN: 2 thumbnail besar */}
                    <div className="lg:col-span-4 flex flex-col gap-3 mt-3 lg:mt-0">
                        {sideItems.map((item) => {
                            const thumbSrc = thumbs[item.id];
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setSelected(item)}
                                    className="relative flex-1 rounded-xl overflow-hidden bg-gray-200 hover:opacity-90 transition aspect-video"
                                >
                                    {thumbSrc ? (
                                        <img
                                            src={thumbSrc}
                                            alt={item.alt}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-xs text-gray-500">
                                            Loading 360°
                                        </div>
                                    )}
                                    <span className="absolute bottom-2 left-2 rounded bg-black/60 px-2 py-0.5 text-[10px] text-white">
                                        360°
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* BAR PILIH RUANGAN */}
                {rooms.length > 1 && (
                    <div className="space-y-1">
                        <p className="text-xs text-black">Pilih ruangan di Gedung:</p>
                        <div className="overflow-x-auto pb-1">
                            <div className="flex gap-2">
                                {rooms.map((room) => (
                                    <button
                                        key={room.id}
                                        onClick={() => setCurrentRoomId(room.id)}
                                        className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium border whitespace-nowrap transition ${room.id === currentRoomId
                                                ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                                                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                            }`}
                                    >
                                        {room.label || room.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* BAR THUMB BAWAH */}
                <div className="flex flex-col gap-3">
                    <div className="flex gap-2 overflow-x-auto">
                        {thumbItems.map((item) => {
                            const isActive = item.id === selected.id;
                            const thumbSrc = thumbs[item.id];

                            return (
                                <button
                                    key={item.id}
                                    onClick={() => setSelected(item)}
                                    className={`relative flex-none w-32 h-20 rounded-xl overflow-hidden bg-gray-200 transition hover:opacity-90 ${isActive ? 'ring-2 ring-amber-400' : ''
                                        }`}
                                >
                                    {thumbSrc ? (
                                        <img
                                            src={thumbSrc}
                                            alt={item.alt}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center text-[10px] text-gray-500">
                                            Loading 360°
                                        </div>
                                    )}
                                    <span className="absolute bottom-1 left-1 rounded bg-black/60 px-1.5 py-0.5 text-[10px] text-white">
                                        360°
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* TOMBOL MENUJU HALAMAN / RUANGAN LAIN */}
                    {otherRooms.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-200">
                            <span className="text-xs text-gray-500 mr-2">
                                Lihat ruangan lain:
                            </span>
                            {otherRooms.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
