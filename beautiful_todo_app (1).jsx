import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, CheckCircle, Circle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function BeautifulTodoApp() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, done: false }]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center p-6 text-white">
      <motion.h1
        className="text-4xl font-bold mb-6 mt-10 drop-shadow-lg"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        ✨ TODO App ✨
      </motion.h1>

      <Card className="bg-white/20 backdrop-blur-lg border-none shadow-xl w-full max-w-md rounded-2xl">
        <CardContent className="p-5">
          <div className="flex items-center gap-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What needs to be done?"
              className="bg-white/30 text-white placeholder:text-white/60 border-none rounded-xl focus:ring-2 focus:ring-pink-300"
            />
            <Button
              onClick={addTask}
              className="bg-pink-500 hover:bg-pink-600 text-white rounded-full shadow-lg"
            >
              <Plus className="w-5 h-5" />
            </Button>
          </div>

          <div className="mt-5 space-y-3 max-h-[60vh] overflow-y-auto scrollbar-hide">
            {tasks.length === 0 && (
              <p className="text-white/70 text-center mt-10">No tasks yet. Add one! 🌸</p>
            )}
            {tasks.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-center justify-between p-3 rounded-xl transition-all duration-300 ${
                  task.done ? 'bg-green-400/20 line-through text-white/70' : 'bg-white/10'
                }`}
              >
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => toggleTask(task.id)}>
                  {task.done ? (
                    <CheckCircle className="text-green-400" />
                  ) : (
                    <Circle className="text-white/60" />
                  )}
                  <span className="text-lg">{task.text}</span>
                </div>
                <Trash2
                  className="text-red-400 hover:text-red-500 cursor-pointer"
                  onClick={() => deleteTask(task.id)}
                />
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>

      <footer className="mt-10 text-white/70 text-sm">Made with 💖 by Pritam</footer>
    </div>
  );
}
