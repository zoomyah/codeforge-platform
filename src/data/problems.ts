import type { Problem } from './types';

// All problems use a stdin/stdout (Judge0-style) convention so that grading is
// a pure stdout comparison. The JS starter wires up readline()/console.log();
// Python uses input(); C++ uses cin/getline. JavaScript runs live in-browser.

export const PROBLEMS: Problem[] = [
  {
    id: 'p1',
    slug: 'two-sum',
    title: 'Two Sum',
    difficulty: 'easy',
    topic: 'Array / Hash Map',
    points: 10,
    acceptance: 54.2,
    description:
      'Given an array of integers `nums` and an integer `target`, return the indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input has exactly one solution, and you may not use the same element twice. The answer can be returned in any order.\n\nInput: first line is a JSON array of integers; second line is the target integer.\nOutput: a JSON array of the two indices.',
    examples: [
      {
        input: '[2,7,11,15]\n9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: '[3,2,4]\n6',
        output: '[1,2]',
      },
    ],
    testCases: [
      { name: 'Example 1', input: '[2,7,11,15]\n9', expected: '[0,1]' },
      { name: 'Example 2', input: '[3,2,4]\n6', expected: '[1,2]' },
      { name: 'Hidden 1', input: '[3,3]\n6', expected: '[0,1]', hidden: true },
      { name: 'Hidden 2', input: '[1,5,8,12,13]\n14', expected: '[0,4]', hidden: true },
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      'Only one valid answer exists.',
    ],
    starterCode: {
      javascript: `function twoSum(nums, target) {
  // TODO: return indices of the two numbers that add up to target.
  return [];
}

// --- I/O scaffolding (do not remove) ---
const nums = JSON.parse(readline());
const target = Number(readline());
console.log(JSON.stringify(twoSum(nums, target)));
`,
      python: `import json

def two_sum(nums, target):
    # TODO: return indices of the two numbers that add up to target.
    return []

# --- I/O scaffolding (do not remove) ---
nums = json.loads(input())
target = int(input())
print(json.dumps(two_sum(nums, target)))
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    // TODO: return indices of the two numbers that add up to target.
    return {};
}

int main() {
    string line;
    getline(cin, line); // e.g. [2,7,11,15]
    vector<int> nums;
    string cur;
    for (char c : line) {
        if (isdigit(c)) cur += c;
        else if (!cur.empty()) { nums.push_back(stoi(cur)); cur.clear(); }
    }
    int target; cin >> target;
    auto ans = twoSum(nums, target);
    cout << "[" << ans[0] << "," << ans[1] << "]" << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'p2',
    slug: 'reverse-string',
    title: 'Reverse String',
    difficulty: 'easy',
    topic: 'String / Two Pointers',
    points: 10,
    acceptance: 78.1,
    description:
      'Given a single string as input, print the string with its characters reversed.\n\nInput: one line containing the string.\nOutput: the reversed string.',
    examples: [
      { input: 'hello', output: 'olleh' },
      { input: 'Hannah', output: 'hannaH' },
    ],
    testCases: [
      { name: 'Example 1', input: 'hello', expected: 'olleh' },
      { name: 'Example 2', input: 'Hannah', expected: 'hannaH' },
      { name: 'Hidden 1', input: 'CodeForge', expected: 'egroFedoC', hidden: true },
      { name: 'Hidden 2', input: 'racecar', expected: 'racecar', hidden: true },
    ],
    constraints: ['1 <= s.length <= 10^5', 's consists of printable ASCII characters.'],
    starterCode: {
      javascript: `// Read a single line and print it reversed.
const s = readline();
let reversed = '';
for (let i = s.length - 1; i >= 0; i--) reversed += s[i];
console.log(reversed);
`,
      python: `s = input()
print(s[::-1])
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    reverse(s.begin(), s.end());
    cout << s << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'p3',
    slug: 'fizz-buzz',
    title: 'FizzBuzz',
    difficulty: 'easy',
    topic: 'Math / Simulation',
    points: 10,
    acceptance: 71.4,
    description:
      'Given an integer n, print the FizzBuzz sequence from 1 to n (inclusive), one value per line:\n\n- "FizzBuzz" if divisible by 3 and 5\n- "Fizz" if divisible by 3\n- "Buzz" if divisible by 5\n- the number itself otherwise\n\nInput: one line containing integer n.\nOutput: n lines of the FizzBuzz sequence.',
    examples: [
      { input: '3', output: '1\n2\nFizz' },
      { input: '5', output: '1\n2\nFizz\n4\nBuzz' },
    ],
    testCases: [
      { name: 'Example 1', input: '3', expected: '1\n2\nFizz' },
      { name: 'Example 2', input: '5', expected: '1\n2\nFizz\n4\nBuzz' },
      {
        name: 'Hidden 1',
        input: '15',
        expected: `1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz`,
        hidden: true,
      },
      { name: 'Hidden 2', input: '1', expected: '1', hidden: true },
    ],
    constraints: ['1 <= n <= 10^4'],
    starterCode: {
      javascript: `// Given an integer n, print FizzBuzz from 1 to n.
const n = Number(readline());
for (let i = 1; i <= n; i++) {
  if (i % 15 === 0) console.log('FizzBuzz');
  else if (i % 3 === 0) console.log('Fizz');
  else if (i % 5 === 0) console.log('Buzz');
  else console.log(i);
}
`,
      python: `n = int(input())
for i in range(1, n + 1):
    if i % 15 == 0:
        print("FizzBuzz")
    elif i % 3 == 0:
        print("Fizz")
    elif i % 5 == 0:
        print("Buzz")
    else:
        print(i)
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;
    for (int i = 1; i <= n; i++) {
        if (i % 15 == 0) cout << "FizzBuzz" << endl;
        else if (i % 3 == 0) cout << "Fizz" << endl;
        else if (i % 5 == 0) cout << "Buzz" << endl;
        else cout << i << endl;
    }
    return 0;
}
`,
    },
  },
  {
    id: 'p4',
    slug: 'valid-palindrome',
    title: 'Valid Palindrome',
    difficulty: 'easy',
    topic: 'String / Two Pointers',
    points: 10,
    acceptance: 49.8,
    description:
      'Given a string s, print "true" if it is a palindrome considering only alphanumeric characters and ignoring cases; otherwise print "false".\n\nInput: one line containing the string.\nOutput: "true" or "false".',
    examples: [
      {
        input: 'A man, a plan, a canal: Panama',
        output: 'true',
        explanation: '"amanaplanacanalpanama" is a palindrome.',
      },
      { input: 'race a car', output: 'false' },
    ],
    testCases: [
      { name: 'Example 1', input: 'A man, a plan, a canal: Panama', expected: 'true' },
      { name: 'Example 2', input: 'race a car', expected: 'false' },
      { name: 'Hidden 1', input: ' ', expected: 'true', hidden: true },
      { name: 'Hidden 2', input: '0P', expected: 'false', hidden: true },
    ],
    constraints: ['1 <= s.length <= 2 * 10^5', 's consists of printable ASCII characters.'],
    starterCode: {
      javascript: `// Print "true" if the string is a palindrome (alphanumeric only, case-insensitive).
const s = readline();
let filtered = '';
for (const ch of s) {
  const lower = ch.toLowerCase();
  const isAlpha = lower >= 'a' && lower <= 'z';
  const isDigit = ch >= '0' && ch <= '9';
  if (isAlpha || isDigit) filtered += lower;
}
let reversed = '';
for (let i = filtered.length - 1; i >= 0; i--) reversed += filtered[i];
console.log(filtered === reversed ? 'true' : 'false');
`,
      python: `s = input()
filtered = ''.join(ch.lower() for ch in s if ch.isalnum())
print("true" if filtered == filtered[::-1] else "false")
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    string f;
    for (char c : s) if (isalnum((unsigned char)c)) f += tolower(c);
    string r = f;
    reverse(r.begin(), r.end());
    cout << (f == r ? "true" : "false") << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'p5',
    slug: 'fibonacci-number',
    title: 'Fibonacci Number',
    difficulty: 'easy',
    topic: 'Math / DP',
    points: 10,
    acceptance: 68.0,
    description:
      'The Fibonacci numbers are defined as F(0) = 0, F(1) = 1, and F(n) = F(n-1) + F(n-2) for n > 1.\n\nGiven a non-negative integer n, print F(n).\n\nInput: one line containing integer n.\nOutput: the Fibonacci number F(n).',
    examples: [
      { input: '2', output: '1', explanation: 'F(2) = F(1) + F(0) = 1 + 0 = 1.' },
      { input: '4', output: '3', explanation: 'F(4) = F(3) + F(2) = 2 + 1 = 3.' },
    ],
    testCases: [
      { name: 'Example 1', input: '2', expected: '1' },
      { name: 'Example 2', input: '4', expected: '3' },
      { name: 'Hidden 1', input: '10', expected: '55', hidden: true },
      { name: 'Hidden 2', input: '0', expected: '0', hidden: true },
      { name: 'Hidden 3', input: '20', expected: '6765', hidden: true },
    ],
    constraints: ['0 <= n <= 30'],
    starterCode: {
      javascript: `// F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2).
const n = Number(readline());
let a = 0, b = 1;
for (let i = 0; i < n; i++) {
  const next = a + b;
  a = b;
  b = next;
}
console.log(a);
`,
      python: `n = int(input())
a, b = 0, 1
for _ in range(n):
    a, b = b, a + b
print(a)
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    int n; cin >> n;
    long long a = 0, b = 1;
    for (int i = 0; i < n; i++) {
        long long next = a + b;
        a = b; b = next;
    }
    cout << a << endl;
    return 0;
}
`,
    },
  },
  {
    id: 'p6',
    slug: 'valid-parentheses',
    title: 'Valid Parentheses',
    difficulty: 'medium',
    topic: 'Stack / String',
    points: 15,
    acceptance: 40.9,
    description:
      'Given a string s containing just the characters "(", ")", "{", "}", "[" and "]", print "true" if the input string is valid; otherwise print "false".\n\nAn input string is valid if:\n- Open brackets must be closed by the same type of brackets.\n- Open brackets must be closed in the correct order.\n- Every close bracket has a corresponding open bracket of the same type.\n\nInput: one line containing the bracket string (may be empty).\nOutput: "true" or "false".',
    examples: [
      { input: '()', output: 'true' },
      { input: '()[]{}', output: 'true' },
      { input: '(]', output: 'false' },
    ],
    testCases: [
      { name: 'Example 1', input: '()', expected: 'true' },
      { name: 'Example 2', input: '()[]{}', expected: 'true' },
      { name: 'Example 3', input: '(]', expected: 'false' },
      { name: 'Hidden 1', input: '([)]', expected: 'false', hidden: true },
      { name: 'Hidden 2', input: '{[]}', expected: 'true', hidden: true },
      { name: 'Hidden 3', input: '', expected: 'true', hidden: true },
    ],
    constraints: ['1 <= s.length <= 10^4', 's consists of only the characters ()[]{}.'],
    starterCode: {
      javascript: `// Print "true" if the bracket string is valid.
const s = readline() ?? '';
const stack = [];
const pairs = { ')': '(', ']': '[', '}': '{' };
let valid = true;
for (const ch of s) {
  if (ch === '(' || ch === '[' || ch === '{') stack.push(ch);
  else {
    const top = stack.pop();
    if (top !== pairs[ch]) { valid = false; break; }
  }
}
if (stack.length > 0) valid = false;
console.log(valid ? 'true' : 'false');
`,
      python: `s = input()
stack = []
pairs = {')': '(', ']': '[', '}': '{'}
valid = True
for ch in s:
    if ch in '([{':
        stack.append(ch)
    else:
        top = stack.pop() if stack else ''
        if top != pairs.get(ch, ''):
            valid = False
            break
if stack:
    valid = False
print("true" if valid else "false")
`,
      cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    stack<char> st;
    unordered_map<char,char> pairs = {{')','('}, {']','['}, {'}','{'}};
    bool valid = true;
    for (char ch : s) {
        if (ch=='('||ch=='['||ch=='{') st.push(ch);
        else {
            char top = st.empty() ? 0 : st.top();
            if (!st.empty()) st.pop();
            if (top != pairs[ch]) { valid = false; break; }
        }
    }
    if (!st.empty()) valid = false;
    cout << (valid ? "true" : "false") << endl;
    return 0;
}
`,
    },
  },
];

export function getProblem(slug: string): Problem | undefined {
  return PROBLEMS.find((p) => p.slug === slug);
}

export function getProblemById(id: string): Problem | undefined {
  return PROBLEMS.find((p) => p.id === id);
}
