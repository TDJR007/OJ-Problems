class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.length() != t.length())
            return false;
        
        // We plan to map all alphabets to indices to get frequency
        vector <int> s_vec (26, 0);
        vector <int> t_vec (26, 0);
        // static int s_arr[26];
        // static int t_arr[26];

        for (int i = 0; i < s.length(); i++) {
            int s_chr = (int)s[i] - 97; // subtract from 97 (ascii value for a)
            int t_chr = (int)t[i] - 97;

            s_vec[s_chr] += 1; // Increase count of the respective alphabet
            t_vec[t_chr] += 1;
        }

        // Finally compare the 2 vectors

        for (int i = 0; i < s_vec.size(); i++) {
            if (s_vec[i] != t_vec[i]) return false;
        }

        return true;
    }
};