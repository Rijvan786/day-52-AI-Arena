import { useState } from 'react';
import ChatInterface from './components/ChatInterface';
import './App.css';
import axios from "axios"

const MOCK_RESPONSE = {
  solution_1: `Here is the solution using an iterative approach:

\`\`\`javascript
function findLongestPalindrome(s) {
    if (!s) return "";
    let longest = "";
    
    for (let i = 0; i < s.length; i++) {
        // Odd length palindrome
        let l = i, r = i;
        while (l >= 0 && r < s.length && s[l] === s[r]) {
            if (r - l + 1 > longest.length) longest = s.slice(l, r + 1);
            l--; r++;
        }
            
        // Even length palindrome
        l = i; r = i + 1;
        while (l >= 0 && r < s.length && s[l] === s[r]) {
            if (r - l + 1 > longest.length) longest = s.slice(l, r + 1);
            l--; r++;
        }
    }
    return longest;
}
\`\`\`
This approach expands around the center. It has a time complexity of **O(n²)** and a space complexity of **O(1)**.`,
  solution_2: `You can solve this using dynamic programming:

\`\`\`javascript
function longestPalindrome(s) {
    const n = s.length;
    if (n === 0) return "";
    
    const dp = Array(n).fill(null).map(() => Array(n).fill(false));
    let longest = "";
    
    for (let i = 0; i < n; i++) {
        dp[i][i] = true;
        longest = s[i];
    }
        
    for (let length = 2; length <= n; length++) {
        for (let i = 0; i <= n - length; i++) {
            let j = i + length - 1;
            if (s[i] === s[j]) {
                if (length === 2 || dp[i+1][j-1]) {
                    dp[i][j] = true;
                    if (length > longest.length) {
                        longest = s.slice(i, j + 1);
                    }
                }
            }
        }
    }
    return longest;
}
\`\`\`
This uses dynamic programming. Time complexity is **O(n²)** and space complexity is **O(n²)** due to the 2D array.`,
  judge: {
    solution_1_score: 9.5,
    solution_2_score: 8.0,
    solution_1_reasoning: "Solution A is excellent. The expand-around-center approach is intuitive and optimal for space. O(1) space complexity makes it significantly more efficient for long strings.",
    solution_2_reasoning: "Solution B is correct but relies on DP which requires O(n²) space. This is unnecessary overhead when an O(1) space solution exists, and it will fail on very large inputs due to memory limits."
  }
};

function App() {
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
 
  const handleSendMessage = async (text) => {

    const response=await axios.post("http://localhost:3000/invoke",{input:text})
    console.log(response.data);
    const {result}=response.data
    console.log(result);
    const newMessage = {
      id: Date.now(),
      problem: text,
      solution_1:result.solution_1,
      solution_2:result.solution_2,
      judge:result.judge
    };
    
    setMessages(prev => [...prev, newMessage]);

    // Add to history if it's the first message of a new session
    if (messages.length === 0) {
      setHistory(prev => [{ title: text.substring(0, 30) + (text.length > 30 ? '...' : '') }, ...prev]);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
  };

  return (
    <ChatInterface 
      messages={messages} 
      history={history} 
      onSendMessage={handleSendMessage} 
      onNewChat={handleNewChat} 
    />
  );
}

export default App;
