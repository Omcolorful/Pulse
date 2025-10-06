import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { 
  MessageCircle, 
  X, 
  Send, 
  Plus, 
  UserPlus, 
  Trash2, 
  UserMinus,
  Search,
  MoreVertical,
  Online,
  Offline
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

interface Friend {
  id: string;
  name: string;
  username: string;
  avatar: string;
  status: 'online' | 'offline';
  lastSeen?: string;
}

interface ChatMessage {
  id: string;
  senderId: string;
  message: string;
  timestamp: Date;
  type: 'sent' | 'received';
}

interface Chat {
  id: string;
  friendId: string;
  messages: ChatMessage[];
  unreadCount: number;
}

interface ChatProps {
  isVisible: boolean;
  accentColor?: 'purple' | 'blue' | 'cyan' | 'emerald' | 'yellow' | 'orange' | 'red' | 'pink';
}

export function Chat({ isVisible, accentColor = 'purple' }: ChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeView, setActiveView] = useState<'friends' | 'chat' | 'add-friend'>('friends');
  const [selectedChat, setSelectedChat] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [newFriendUsername, setNewFriendUsername] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock data
  const [friends, setFriends] = useState<Friend[]>([
    {
      id: '1',
      name: 'Alex Chen',
      username: 'alexc_gamer',
      avatar: '🎮',
      status: 'online',
    },
    {
      id: '2',
      name: 'Sarah Kim',
      username: 'sarahk_defi',
      avatar: '🚀',
      status: 'offline',
      lastSeen: '2 hours ago',
    },
    {
      id: '3',
      name: 'Mike Johnson',
      username: 'mikej_web3',
      avatar: '⚡',
      status: 'online',
    },
  ]);

  const [chats, setChats] = useState<Chat[]>([
    {
      id: '1',
      friendId: '1',
      messages: [
        {
          id: '1',
          senderId: '1',
          message: 'Hey! Want to play a round of Tic-Tac-Toe?',
          timestamp: new Date(Date.now() - 300000),
          type: 'received',
        },
        {
          id: '2',
          senderId: 'me',
          message: 'Sure! Let\'s do a $10 wager match',
          timestamp: new Date(Date.now() - 240000),
          type: 'sent',
        },
        {
          id: '3',
          senderId: '1',
          message: 'Perfect! Starting a game now',
          timestamp: new Date(Date.now() - 180000),
          type: 'received',
        },
      ],
      unreadCount: 0,
    },
    {
      id: '2',
      friendId: '2',
      messages: [
        {
          id: '4',
          senderId: '2',
          message: 'The new DeFi features look amazing!',
          timestamp: new Date(Date.now() - 7200000),
          type: 'received',
        },
      ],
      unreadCount: 1,
    },
  ]);

  const totalUnreadCount = chats.reduce((sum, chat) => sum + chat.unreadCount, 0);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectedChat, chats]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return;

    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      senderId: 'me',
      message: newMessage.trim(),
      timestamp: new Date(),
      type: 'sent',
    };

    setChats(prev => prev.map(chat => 
      chat.id === selectedChat 
        ? { ...chat, messages: [...chat.messages, newMsg] }
        : chat
    ));

    setNewMessage('');
  };

  const handleAddFriend = () => {
    if (!newFriendUsername.trim()) return;

    const newFriend: Friend = {
      id: Date.now().toString(),
      name: newFriendUsername,
      username: newFriendUsername.toLowerCase().replace(/\s+/g, '_'),
      avatar: '👤',
      status: Math.random() > 0.5 ? 'online' : 'offline',
      lastSeen: Math.random() > 0.5 ? undefined : '5 minutes ago',
    };

    setFriends(prev => [...prev, newFriend]);
    setNewFriendUsername('');
    setActiveView('friends');
  };

  const handleDeleteFriend = (friendId: string) => {
    setFriends(prev => prev.filter(f => f.id !== friendId));
    setChats(prev => prev.filter(c => c.friendId !== friendId));
    if (selectedChat && chats.find(c => c.id === selectedChat)?.friendId === friendId) {
      setSelectedChat(null);
      setActiveView('friends');
    }
  };

  const handleDeleteChat = (chatId: string) => {
    setChats(prev => prev.filter(c => c.id !== chatId));
    if (selectedChat === chatId) {
      setSelectedChat(null);
      setActiveView('friends');
    }
  };

  const startChat = (friendId: string) => {
    let existingChat = chats.find(c => c.friendId === friendId);
    
    if (!existingChat) {
      const newChat: Chat = {
        id: Date.now().toString(),
        friendId,
        messages: [],
        unreadCount: 0,
      };
      setChats(prev => [...prev, newChat]);
      existingChat = newChat;
    }

    setSelectedChat(existingChat.id);
    setActiveView('chat');
    
    // Mark as read
    setChats(prev => prev.map(chat => 
      chat.id === existingChat!.id 
        ? { ...chat, unreadCount: 0 }
        : chat
    ));
  };

  const filteredFriends = friends.filter(friend =>
    friend.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    friend.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedChatData = selectedChat ? chats.find(c => c.id === selectedChat) : null;
  const selectedFriend = selectedChatData ? friends.find(f => f.id === selectedChatData.friendId) : null;

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Bubble */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg hover:shadow-xl transition-all duration-200 relative"
        >
          <MessageCircle className="h-6 w-6 text-white" />
          {totalUnreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center bg-red-500 text-white text-xs rounded-full">
              {totalUnreadCount > 9 ? '9+' : totalUnreadCount}
            </Badge>
          )}
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="w-80 h-96 glass-card bg-white/95 backdrop-blur-md border border-orange-200/50 shadow-2xl">
          <CardHeader className="flex flex-row items-center justify-between p-4 bg-gradient-to-r from-orange-100/50 to-orange-200/50">
            <CardTitle className="text-orange-800 flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              {activeView === 'friends' && 'Friends'}
              {activeView === 'chat' && selectedFriend?.name}
              {activeView === 'add-friend' && 'Add Friend'}
            </CardTitle>
            <div className="flex items-center space-x-2">
              {activeView === 'friends' && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setActiveView('add-friend')}
                  className="h-7 w-7 p-0 hover:bg-orange-100"
                >
                  <UserPlus className="h-4 w-4" />
                </Button>
              )}
              {activeView === 'chat' && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setActiveView('friends')}
                  className="h-7 w-7 p-0 hover:bg-orange-100"
                >
                  <Plus className="h-4 w-4 rotate-45" />
                </Button>
              )}
              {activeView === 'add-friend' && (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setActiveView('friends')}
                  className="h-7 w-7 p-0 hover:bg-orange-100"
                >
                  <Plus className="h-4 w-4 rotate-45" />
                </Button>
              )}
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setIsOpen(false)}
                className="h-7 w-7 p-0 hover:bg-orange-100"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-0 h-full">
            {/* Friends List View */}
            {activeView === 'friends' && (
              <div className="h-full flex flex-col">
                <div className="p-3 border-b">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search friends..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 h-8"
                    />
                  </div>
                </div>
                <ScrollArea className="flex-1">
                  <div className="p-2 space-y-1">
                    {filteredFriends.map((friend) => {
                      const friendChat = chats.find(c => c.friendId === friend.id);
                      return (
                        <div
                          key={friend.id}
                          className="flex items-center justify-between p-2 rounded-lg hover:bg-orange-50 cursor-pointer group"
                          onClick={() => startChat(friend.id)}
                        >
                          <div className="flex items-center space-x-3 flex-1">
                            <div className="relative">
                              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                                <span className="text-sm">{friend.avatar}</span>
                              </div>
                              <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                                friend.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                              }`} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center space-x-2">
                                <p className="text-sm font-medium text-gray-900 truncate">
                                  {friend.name}
                                </p>
                                {friendChat && friendChat.unreadCount > 0 && (
                                  <Badge className="h-4 w-4 flex items-center justify-center bg-orange-500 text-white text-xs rounded-full">
                                    {friendChat.unreadCount}
                                  </Badge>
                                )}
                              </div>
                              <p className="text-xs text-gray-500 truncate">
                                @{friend.username}
                                {friend.status === 'offline' && friend.lastSeen && 
                                  ` • ${friend.lastSeen}`
                                }
                              </p>
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <MoreVertical className="h-3 w-3" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-40">
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  startChat(friend.id);
                                }}
                              >
                                <MessageCircle className="h-4 w-4 mr-2" />
                                Chat
                              </DropdownMenuItem>
                              {friendChat && (
                                <DropdownMenuItem
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteChat(friendChat.id);
                                  }}
                                  className="text-red-600"
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete Chat
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteFriend(friend.id);
                                }}
                                className="text-red-600"
                              >
                                <UserMinus className="h-4 w-4 mr-2" />
                                Remove Friend
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      );
                    })}
                    {filteredFriends.length === 0 && (
                      <div className="text-center py-8">
                        <p className="text-sm text-gray-500">No friends found</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </div>
            )}

            {/* Add Friend View */}
            {activeView === 'add-friend' && (
              <div className="p-4 space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">
                    Friend's Username
                  </label>
                  <Input
                    placeholder="Enter username..."
                    value={newFriendUsername}
                    onChange={(e) => setNewFriendUsername(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddFriend()}
                  />
                </div>
                <Button
                  onClick={handleAddFriend}
                  disabled={!newFriendUsername.trim()}
                  className="w-full bg-orange-600 hover:bg-orange-700"
                >
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add Friend
                </Button>
              </div>
            )}

            {/* Chat View */}
            {activeView === 'chat' && selectedChatData && selectedFriend && (
              <div className="h-full flex flex-col">
                <div className="flex-1 flex flex-col">
                  <ScrollArea className="flex-1 p-3">
                    <div className="space-y-3">
                      {selectedChatData.messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.type === 'sent' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[70%] p-2 rounded-lg ${
                              message.type === 'sent'
                                ? 'bg-orange-500 text-white'
                                : 'bg-gray-100 text-gray-900'
                            }`}
                          >
                            <p className="text-sm">{message.message}</p>
                            <p className={`text-xs mt-1 ${
                              message.type === 'sent' ? 'text-orange-100' : 'text-gray-500'
                            }`}>
                              {message.timestamp.toLocaleTimeString([], { 
                                hour: '2-digit', 
                                minute: '2-digit' 
                              })}
                            </p>
                          </div>
                        </div>
                      ))}
                      <div ref={messagesEndRef} />
                    </div>
                  </ScrollArea>
                  <Separator />
                  <div className="p-3">
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        className="flex-1"
                      />
                      <Button
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        size="sm"
                        className="bg-orange-600 hover:bg-orange-700"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}