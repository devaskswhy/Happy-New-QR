import React from 'react';
import { QRCodeSVG } from 'qrcode.react';

const ShareQR = () => {
    const currentUrl = window.location.href;

    return (
        <div className="mt-12 mb-8 flex flex-col items-center justify-center">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20">
                <QRCodeSVG
                    value={currentUrl}
                    size={120}
                    level="H"
                    includeMargin={true}
                    bgColor={"#ffffff"}
                    fgColor={"#000000"}
                    className="rounded-lg"
                />
            </div>
            <p className="text-gray-400 text-xs mt-3 uppercase tracking-widest">Scan to Share</p>
        </div>
    );
};

export default ShareQR;
