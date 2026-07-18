// Valid Parentheses — Stack-based bracket matching
function isValid(s) {
  var stack = [];
  var map = { ")": "(", "]": "[", "}": "{" };
  for (var i = 0; i < s.length; i++) {
    var ch = s[i];
    console.log("ch= ",ch, "stack= ",stack);
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    } else {
      if (stack.length === 0 || stack.pop() !== map[ch]) {
        return false;
      }
    }
  }
  return stack.length === 0;
}

var tests = ["()", "()[]{}", "(]", "([)]", "{[]}"];
for (var i = 0; i < tests.length; i++) {
  console.log(tests[i] + " → " + isValid(tests[i]));
}
