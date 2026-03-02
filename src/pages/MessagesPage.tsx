import { useState } from 'react';
import { ArrowLeft, Send, Camera, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppLayout from '@/components/AppLayout';
import { messages as mockMessages } from '@/data/mock';

const chatMessages = [
  { id: '1', text: 'Hi, is this still available?', sent: true, time: '2:30 PM' },
  { id: '2', text: 'Yes, the phone is still available!', sent: false, time: '2:31 PM' },
  { id: '3', text: 'Can you do ₵4,000?', sent: true, time: '2:32 PM' },
  { id: '4', text: 'Last price is ₵4,300. It\'s brand new with warranty.', sent: false, time: '2:33 PM' },
];

const quickReplies = ['Is this available?', 'What\'s the last price?', 'Can you deliver?', 'Send more photos'];

const MessagesPage = () => {
  const navigate = useNavigate();
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [msgs, setMsgs] = useState(chatMessages);

  const sendMessage = () => {
    if (!message.trim()) return;
    setMsgs([...msgs, { id: Date.now().toString(), text: message, sent: true, time: 'Now' }]);
    setMessage('');
  };

  if (selectedChat) {
    const chat = mockMessages.find((m) => m.id === selectedChat);
    return (
      <div className="max-w-4xl mx-auto min-h-screen bg-background flex flex-col">
        {/* Chat Header */}
        <header className="bg-card border-b border-border px-4 py-3">
          <div className="flex items-center gap-3">
            <button onClick={() => setSelectedChat(null)}><ArrowLeft size={20} /></button>
            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
              {chat?.sellerName[0]}
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold">{chat?.sellerName}</span>
                {chat?.verified && <span className="text-success text-xs">✓</span>}
              </div>
              <span className="text-[10px] text-muted-foreground">Online</span>
            </div>
          </div>
          {/* Pinned Product */}
          <div className="mt-2 flex items-center gap-2 bg-muted rounded-xl p-2">
            <img src={chat?.productImage} alt="" className="w-10 h-10 rounded-lg object-cover" />
            <span className="text-xs font-medium flex-1 truncate">{chat?.productTitle}</span>
            <ChevronRight size={14} className="text-muted-foreground" />
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {msgs.map((m) => (
            <div key={m.id} className={`flex ${m.sent ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${m.sent ? 'bg-chat-sent text-primary-foreground rounded-br-sm' : 'bg-chat-received text-foreground rounded-bl-sm'}`}>
                <p className="text-sm">{m.text}</p>
                <p className={`text-[10px] mt-1 ${m.sent ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{m.time}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Replies */}
        <div className="flex gap-2 px-4 overflow-x-auto scrollbar-none pb-2">
          {quickReplies.map((qr) => (
            <button key={qr} onClick={() => setMessage(qr)} className="px-3 py-1.5 bg-muted rounded-full text-xs font-medium whitespace-nowrap text-foreground">
              {qr}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="bg-card border-t border-border px-4 py-3">
          <div className="flex items-center gap-2">
            <button className="text-muted-foreground"><Camera size={20} /></button>
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type a message..."
              className="flex-1 bg-muted rounded-full px-4 py-2.5 text-sm outline-none"
            />
            <button onClick={sendMessage} className="gradient-primary text-primary-foreground p-2.5 rounded-full">
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AppLayout>
      <header className="bg-card border-b border-border px-4 py-3">
        <h1 className="text-lg font-bold">Messages</h1>
      </header>
      <div className="px-4 py-2">
        {mockMessages.map((m) => (
          <button
            key={m.id}
            onClick={() => setSelectedChat(m.id)}
            className="w-full flex items-center gap-3 py-3 border-b border-border last:border-0 text-left"
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                {m.sellerName[0]}
              </div>
              {m.unread > 0 && (
                <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {m.unread}
                </span>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-sm">{m.sellerName}</span>
                  {m.verified && <span className="text-success text-xs">✓</span>}
                </div>
                <span className="text-[10px] text-muted-foreground">{m.timestamp}</span>
              </div>
              <p className="text-xs text-muted-foreground truncate mt-0.5">{m.lastMessage}</p>
            </div>
            <img src={m.productImage} alt="" className="w-10 h-10 rounded-lg object-cover" />
          </button>
        ))}
      </div>
    </AppLayout>
  );
};

export default MessagesPage;
