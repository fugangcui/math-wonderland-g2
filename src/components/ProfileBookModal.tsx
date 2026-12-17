import React, { useState } from 'react';
import { BookOpen, Check, Edit3, Plus, Trash2, Users, X } from 'lucide-react';
import { getMathBookById, MATH_BOOKS } from '../data/mathBooks';
import type { ChildProfile, MathBookId } from '../types';
import { sound } from '../utils/sound';

const AVATARS = ['🐱', '🐈', '🐾', '🐼', '🐰', '🦁', '🦊', '🐶', '🦄', '🐸'];

interface ProfileBookModalProps {
  initialTab: 'textbook' | 'profiles';
  profiles: ChildProfile[];
  activeProfile: ChildProfile;
  onChangeBook: (bookId: MathBookId) => void;
  onSwitchProfile: (id: string) => void;
  onAddProfile: (name: string, avatar: string, bookId: MathBookId) => void;
  onEditProfile: (id: string, name: string, avatar: string) => void;
  onDeleteProfile: (id: string) => void;
  onClose: () => void;
}

export const ProfileBookModal: React.FC<ProfileBookModalProps> = ({
  initialTab,
  profiles,
  activeProfile,
  onChangeBook,
  onSwitchProfile,
  onAddProfile,
  onEditProfile,
  onDeleteProfile,
  onClose
}) => {
  const [tab, setTab] = useState<'textbook' | 'profiles'>(initialTab);
  const [newName, setNewName] = useState('');
  const [newAvatar, setNewAvatar] = useState('🐱');
  const [newBookId, setNewBookId] = useState<MathBookId>(activeProfile.activeBookId ?? '2A');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editAvatar, setEditAvatar] = useState('🐱');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const activeBook = getMathBookById(activeProfile.activeBookId);

  const startEditing = (p: ChildProfile) => {
    setEditingId(p.id);
    setEditName(p.name);
    setEditAvatar(p.avatar);
    setConfirmDeleteId(null);
  };

  const saveEdit = () => {
    if (!editingId || !editName.trim()) return;
    sound.correct();
    onEditProfile(editingId, editName.trim(), editAvatar);
    setEditingId(null);
    setToast('✅ 已更新孩子档案');
  };

  const handleCreate = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    sound.correct();
    onAddProfile(trimmed, newAvatar, newBookId);
    setNewName('');
    const chosen = getMathBookById(newBookId);
    setToast(`🎉 已新建「${trimmed}」（北师大版${chosen.label}）并切换！`);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FFFBF4] rounded-t-3xl sm:rounded-3xl border-t-2 sm:border-2 border-[#EAD9C3] shadow-2xl p-4 sm:p-6 space-y-4 animate-pop safe-bottom">
        {/* 顶部标签栏与关闭 */}
        <div className="flex items-center justify-between gap-2 sticky top-0 bg-[#FFFBF4]/95 backdrop-blur-xs pb-2 border-b border-[#F1E4D1] z-10">
          <div className="flex items-center gap-1 bg-[#F5ECDF] p-1 rounded-2xl">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setTab('textbook');
                setToast(null);
              }}
              className={`px-3 sm:px-4 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap transition-all ${
                tab === 'textbook'
                  ? 'bg-[#FF7A59] text-white shadow-sm'
                  : 'text-[#635D6B] hover:text-[#2D2A32]'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>选年级教材</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sound.click();
                setTab('profiles');
                setToast(null);
              }}
              className={`px-3 sm:px-4 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap transition-all ${
                tab === 'profiles'
                  ? 'bg-[#FF7A59] text-white shadow-sm'
                  : 'text-[#635D6B] hover:text-[#2D2A32]'
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span>使用人 ({profiles.length})</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.click();
              onClose();
            }}
            className="p-2 rounded-xl bg-white border-2 border-[#EAD9C3] text-[#6E6358] shrink-0"
            aria-label="关闭弹窗"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {toast && (
          <div className="rounded-2xl bg-[#E8FBF2] border border-[#9FE2C0] px-3.5 py-2 text-xs sm:text-sm font-black text-[#126142]">
            {toast}
          </div>
        )}

        {/* ================== Tab 1: 选择北师大版 2~6 年级教材 ================== */}
        {tab === 'textbook' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#FFF3DF] border border-[#F3D7AC] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs sm:text-sm font-bold text-[#6E4400]">
                当前为 <span className="font-black text-[#2D2A32]">{activeProfile.avatar} {activeProfile.name}</span> 选择：
                <span className="ml-1 font-black text-[#C93B1B]">北师大版 · {activeBook.label}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setTab('profiles');
                }}
                className="text-xs font-black text-[#C93B1B] underline underline-offset-2 whitespace-nowrap"
              >
                换个孩子 →
              </button>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="font-black text-sm text-[#2D2A32]">
                  📚 北师大版小学数学（二年级～六年级 · 全 10 册）
                </div>
                <span className="text-[11px] font-bold text-[#8A7E72] bg-[#F5ECDF] px-2 py-0.5 rounded-full whitespace-nowrap shrink-0">
                  含同步 + 奥数
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {MATH_BOOKS.map((book) => {
                  const isSel = book.id === activeBook.id;
                  return (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => {
                        sound.pop();
                        onChangeBook(book.id);
                      }}
                      className={`toy-btn py-2.5 px-3 rounded-2xl text-left transition-all flex items-center justify-between gap-1 ${
                        isSel ? 'toy-btn-coral' : 'toy-btn-cream hover:bg-[#FFF0DB]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="font-black text-sm flex items-center gap-1 whitespace-nowrap">
                          <span>{book.shortLabel}</span>
                          {book.edition.includes('新') && (
                            <span
                              className={`text-[9px] px-1.5 py-0.5 rounded-full font-black ${
                                isSel ? 'bg-white/25 text-white' : 'bg-[#FFE8DC] text-[#C93B1B]'
                              }`}
                            >
                              新版
                            </span>
                          )}
                        </div>
                        <div className={`text-[11px] font-bold truncate ${isSel ? 'text-white/90' : 'text-[#8A7E72]'}`}>
                          {book.label}
                        </div>
                      </div>
                      {isSel && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 当前册目录速览 */}
            <div className="rounded-2xl bg-white border-2 border-[#EFE0C9] p-3.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-black text-sm text-[#2D2A32]">
                  📖 {activeBook.label}（{activeBook.units.length} 个同步单元 + {activeBook.olympiadHalls.length} 座奥数馆）
                </span>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FFF3D1] text-[#8A5000] whitespace-nowrap">
                  {activeBook.edition}
                </span>
              </div>
              <p className="text-xs font-bold text-[#6E6358]">{activeBook.tagline}</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeBook.units.map((u) => (
                  <span
                    key={u.id}
                    className="text-[11px] font-bold px-2 py-0.5 rounded-lg bg-[#FFF8EC] border border-[#F0E2CC] text-[#4A424F]"
                  >
                    {u.emoji} {u.subtitle}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EFE2CE]">
              <p className="text-[11px] font-bold text-[#7A7168]">
                💡 切换册次后，其他年级已获得的星数与错题本都会完整保留。
              </p>
              <button
                type="button"
                onClick={() => {
                  sound.correct();
                  onClose();
                }}
                className="toy-btn toy-btn-coral px-5 py-2.5 rounded-2xl font-black text-sm ml-auto whitespace-nowrap"
              >
                ✅ 确定进入
              </button>
            </div>
          </div>
        )}

        {/* ================== Tab 2: 多人独立档案 ================== */}
        {tab === 'profiles' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#E8FBF2] border border-[#ADE8CA] p-3.5 text-xs font-bold text-[#155E42] space-y-1">
              <div>
                📱 <strong>同一台手机 / iPad 多娃共用</strong>：给大宝、二宝分别建档，各自独立选年级教材、独立记星数和错题本！
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="font-black text-sm text-[#2D2A32]">已有学习档案（点一下立即切换）</div>
              {profiles.map((p) => {
                const pBook = getMathBookById(p.activeBookId);
                const isActive = p.id === activeProfile.id;
                const isEditing = editingId === p.id;
                const isConfirmDelete = confirmDeleteId === p.id;

                if (isEditing) {
                  return (
                    <div
                      key={p.id}
                      className="rounded-2xl border-2 border-[#FF7A59] bg-white p-3.5 space-y-2.5"
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {AVATARS.map((av) => (
                          <button
                            key={av}
                            type="button"
                            onClick={() => setEditAvatar(av)}
                            className={`w-8 h-8 rounded-xl text-lg border-2 ${
                              editAvatar === av ? 'bg-[#FFF3D1] border-[#FF7A59]' : 'bg-white border-[#EAD9C3]'
                            }`}
                          >
                            {av}
                          </button>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 min-w-0">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          maxLength={10}
                          placeholder="输入昵称"
                          className="flex-1 min-w-0 w-full px-3 py-2 rounded-xl border-2 border-[#EAD9C3] font-bold text-sm"
                        />
                        <button
                          type="button"
                          onClick={saveEdit}
                          className="toy-btn toy-btn-coral px-3.5 py-2 rounded-xl font-black text-xs whitespace-nowrap shrink-0"
                        >
                          保存
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="toy-btn toy-btn-cream px-3 py-2 rounded-xl font-black text-xs whitespace-nowrap shrink-0"
                        >
                          取消
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={p.id}
                    className={`rounded-2xl border-2 p-3 flex items-center justify-between gap-2 transition-all ${
                      isActive ? 'bg-[#FFF5E5] border-[#FF7A59]' : 'bg-white border-[#EAD9C3] hover:border-[#FFB299]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        sound.pop();
                        onSwitchProfile(p.id);
                        setToast(`已切换为「${p.avatar} ${p.name}」（${pBook.label}）`);
                      }}
                      className="flex-1 flex items-center gap-3 text-left min-w-0"
                    >
                      <span className="text-3xl shrink-0">{p.avatar}</span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-black text-base text-[#2D2A32] truncate">{p.name}</span>
                          {isActive && (
                            <span className="px-2 py-0.5 rounded-full bg-[#FF7A59] text-white text-[10px] font-black whitespace-nowrap">
                              当前
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-bold text-[#7A7168] truncate">
                          北师大 {pBook.label} · ⭐ {p.stars} 智慧星
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditing(p)}
                        className="p-2 rounded-xl bg-white border border-[#EAD9C3] text-[#6E6358]"
                        title="修改昵称和头像"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      {profiles.length > 1 &&
                        (isConfirmDelete ? (
                          <button
                            type="button"
                            onClick={() => {
                              sound.click();
                              onDeleteProfile(p.id);
                              setConfirmDeleteId(null);
                              setToast(`已删除档案「${p.name}」`);
                            }}
                            className="px-2.5 py-1.5 rounded-xl bg-[#E03B4B] text-white font-black text-[11px] whitespace-nowrap"
                          >
                            确认删除
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(p.id)}
                            className="p-2 rounded-xl bg-[#FFF0F2] border border-[#FFD4D8] text-[#C93040]"
                            title="删除该档案"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-2xl bg-white border-2 border-[#EAD9C3] p-4 space-y-3">
              <div className="font-black text-sm text-[#2D2A32]">➕ 添加新孩子档案</div>
              <div className="flex flex-wrap gap-1.5">
                {AVATARS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => setNewAvatar(av)}
                    className={`w-9 h-9 rounded-xl text-xl border-2 transition-all ${
                      newAvatar === av ? 'bg-[#FFF3D1] border-[#FF7A59] scale-105' : 'bg-white border-[#EAD9C3]'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  id="modal-new-math-profile-name"
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="输入昵称（如：大宝、二宝）"
                  maxLength={10}
                  className="w-full min-w-0 px-3.5 py-2.5 rounded-xl border-2 border-[#EAD9C3] bg-[#FFFDF9] font-bold text-sm focus:outline-none focus:border-[#FF7A59]"
                />
                <select
                  id="modal-new-math-profile-book"
                  value={newBookId}
                  onChange={(e) => setNewBookId(e.target.value as MathBookId)}
                  className="w-full min-w-0 px-3.5 py-2.5 rounded-xl border-2 border-[#EAD9C3] bg-[#FFFDF9] font-bold text-sm focus:outline-none focus:border-[#FF7A59]"
                >
                  {MATH_BOOKS.map((b) => (
                    <option key={b.id} value={b.id}>
                      北师大版 · {b.label}（{b.shortLabel}）
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                disabled={!newName.trim()}
                onClick={handleCreate}
                className="w-full toy-btn toy-btn-coral py-2.5 px-4 rounded-xl font-black text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap disabled:opacity-45"
              >
                <Plus className="w-4 h-4 shrink-0" />
                <span>新建档案并立即切换</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
