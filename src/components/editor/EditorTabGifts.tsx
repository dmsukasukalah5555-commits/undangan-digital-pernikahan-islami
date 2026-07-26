import React from 'react';
import { InvitationData, DigitalGift } from '../../types';
import { Gift, Plus, Trash2, Send } from 'lucide-react';

interface EditorTabGiftsProps {
  data: InvitationData;
  onChange: (newData: InvitationData) => void;
}

export const EditorTabGifts: React.FC<EditorTabGiftsProps> = ({ data, onChange }) => {
  const handleAddGiftAccount = () => {
    const newGift: DigitalGift = {
      bankName: 'BCA',
      accountNumber: '1234567890',
      accountHolder: data.groom.fullName || 'Nama Pemilik',
    };
    onChange({
      ...data,
      gifts: [...data.gifts, newGift],
    });
  };

  const handleUpdateGift = (index: number, field: keyof DigitalGift, value: string) => {
    const updated = [...data.gifts];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, gifts: updated });
  };

  const handleRemoveGift = (index: number) => {
    onChange({
      ...data,
      gifts: data.gifts.filter((_, i) => i !== index),
    });
  };

  return (
    <div className="space-y-6 text-slate-200 text-xs">
      {/* Digital Gifts */}
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex justify-between items-center border-b border-slate-800 pb-2">
          <h3 className="font-semibold text-sky-300 flex items-center gap-2 text-sm">
            <Gift className="w-4 h-4 text-sky-400" /> Amplop Digital / Rekening Kado
          </h3>
          <button
            onClick={handleAddGiftAccount}
            className="px-2.5 py-1.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-[11px] font-medium flex items-center gap-1 transition shadow"
          >
            <Plus className="w-3.5 h-3.5" /> Tambah Rekening
          </button>
        </div>

        {data.gifts.length === 0 ? (
          <div className="text-center py-6 text-slate-400 text-xs bg-slate-950 border border-slate-800 rounded-xl">
            Belum ada rekening kado digital yang ditambahkan. Klik tombol di atas untuk menambahkan.
          </div>
        ) : (
          <div className="space-y-3">
            {data.gifts.map((gift, index) => (
              <div key={index} className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Nama Bank / Dompet Digital</label>
                    <input
                      type="text"
                      value={gift.bankName}
                      onChange={(e) => handleUpdateGift(index, 'bankName', e.target.value)}
                      placeholder="BCA / Mandiri / GoPay"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Nomor Rekening</label>
                    <input
                      type="text"
                      value={gift.accountNumber}
                      onChange={(e) => handleUpdateGift(index, 'accountNumber', e.target.value)}
                      placeholder="1234567890"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-100 font-mono focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[10px] text-slate-400 block mb-1">Atas Nama Pemilik Rekening</label>
                    <input
                      type="text"
                      value={gift.accountHolder}
                      onChange={(e) => handleUpdateGift(index, 'accountHolder', e.target.value)}
                      placeholder="Nama Sesuai Rekening"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>
                <div className="flex justify-end pt-1">
                  <button
                    onClick={() => handleRemoveGift(index)}
                    className="text-red-400 hover:text-red-300 text-[11px] flex items-center gap-1 transition"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus Rekening Ini
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Closing Message */}
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-3">
        <h3 className="font-semibold text-sky-300 text-sm border-b border-slate-800 pb-2">
          Pesan Penutup / Doa Restu
        </h3>
        <textarea
          rows={3}
          value={data.closingMessage}
          onChange={(e) => onChange({ ...data, closingMessage: e.target.value })}
          className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-100 focus:outline-none focus:border-sky-500 resize-none"
        />
      </div>
    </div>
  );
};
