'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import io, { Socket } from 'socket.io-client';
import axios from 'axios';
import useSWR from 'swr';
import { useAuth } from '../../store/auth';
import { format } from 'date-fns';

const fetcher = (url: string, token: string) =>
  axios.get(url, { headers: { Authorization: `Bearer ${token}` } }).then((r) => r.data);

export default function ChatPage() {
  const { token, user } = useAuth();
  const base = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:4000';

  const { data: threads, mutate } = useSWR(token ? `${base}/api/threads` : null, (url) => fetcher(url, token!));
  const [activeId, setActiveId] = useState<string>('');
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [socket, setSocket] = useState<Socket | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!token) return;
    const s = io(base, { auth: { token } });
    setSocket(s);
    return () => { s.disconnect(); };
  }, [token]);

  async function openThread(id: string) {
    setActiveId(id);
    const { data } = await axios.get(`${base}/api/conversations/${id}/messages`, {
      headers: { Authorization: `Bearer ${token}` }, params: { page: 1, limit: 50 }
    });
    setMessages(data.items);
    socket?.emit('conversation:join', id);
    await axios.post(`${base}/api/conversations/${id}/read`, {}, { headers: { Authorization: `Bearer ${token}` } });
    mutate();
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 0);
  }

  function send() {
    if (!activeId || !input) return;
    // optimistic
    const temp = { _id: 'temp-' + Date.now(), sender: user?.id, body: input, createdAt: new Date().toISOString() };
    setMessages((m) => [...m, temp]);
    socket?.emit('message:send', { conversationId: activeId, body: input });
    setInput('');
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 0);
  }

  useEffect(() => {
    if (!socket) return;
    const onNew = (msg: any) => {
      if (msg.conversation === activeId) setMessages((m) => [...m, msg]);
      mutate();
    };
    const onTyping = ({ isTyping }: any) => setTyping(isTyping);
    socket.on('message:new', onNew);
    socket.on('typing', onTyping);
    return () => { socket.off('message:new', onNew); socket.off('typing', onTyping); };
  }, [socket, activeId]);

  function handleTyping(e: React.ChangeEvent<HTMLInputElement>) {
    setInput(e.target.value);
    if (activeId) socket?.emit('typing', { conversationId: activeId, isTyping: true });
    setTimeout(() => {
      if (activeId) socket?.emit('typing', { conversationId: activeId, isTyping: false });
    }, 800);
  }

  async function createThread() {
    const { data } = await axios.post(`${base}/api/threads`, { participantIds: [] }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    await openThread(data._id);
  }

  return (
    <main className="grid grid-cols-12 h-[calc(100vh-120px)] gap-0 rounded-xl overflow-hidden shadow-lg bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800">
      <aside className="col-span-4 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-4 overflow-y-auto">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold">Inbox</h2>
          <button className="border px-2 py-1 rounded text-sm" onClick={createThread}>New</button>
        </div>
        <ul className="space-y-2">
          {(threads || []).map((t: any) => (
            <li key={t._id}>
              <button onClick={() => openThread(t._id)}
                      className={`w-full text-left p-3 rounded-lg transition shadow-sm border border-transparent hover:border-gray-200 dark:hover:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 ${activeId===t._id?'bg-gray-100 dark:bg-gray-900':'bg-white dark:bg-gray-950'}`}>
                <div className="flex items-center justify-between">
                  <span className="font-medium">{t.topic || 'Conversation'}</span>
                  {t.unreadCount > 0 && <span className="text-xs bg-black text-white rounded-full px-2 py-0.5">{t.unreadCount}</span>}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-300 truncate">{t.lastMessage?.body || '—'}</div>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <section className="col-span-8 flex flex-col bg-gray-50 dark:bg-gray-900">
        {activeId ? (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {messages.map((m) => (
                <div key={m._id} className={`max-w-[70%] px-4 py-2 rounded-2xl shadow-sm animate-fadeInUp ${m.sender===user?.id ? 'ml-auto bg-blue-600 text-white rounded-br-none' : 'mr-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-bl-none'}`}>
                  <div className="text-sm">{m.body}</div>
                  <div className="text-[10px] opacity-70">{m.createdAt ? format(new Date(m.createdAt), 'p') : ''}</div>
                </div>
              ))}
              {typing && <div className="text-xs text-gray-500 dark:text-gray-400 px-2 py-1">Someone is typing…</div>}
              <div ref={bottomRef} />
            </div>
            <div className="p-3 border-t dark:border-gray-800 flex gap-2 sticky bottom-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur">
              <input className="flex-1 border rounded p-2 dark:bg-gray-900 dark:border-gray-700" value={input} onChange={handleTyping} placeholder="Type a message..." />
              <button className="px-4 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition" onClick={send}>Send</button>
            </div>
          </div>
        ) : (
          <div className="grid place-items-center h-full text-gray-400 dark:text-gray-500">Select a conversation or create a new one.</div>
        )}
      </section>
    </main>
  );
}