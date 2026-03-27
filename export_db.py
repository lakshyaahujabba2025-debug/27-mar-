import sqlite3
import json

con = sqlite3.connect('/Users/lakshyaahuja/.gemini/antigravity/playground/photonic-sagan/database.sqlite')
con.row_factory = sqlite3.Row
cur = con.cursor()

cur.execute("SELECT * FROM blogs")
blogs = [dict(row) for row in cur.fetchall()]

cur.execute("SELECT * FROM comments")
comments = [dict(row) for row in cur.fetchall()]

data = {
    "blogs": blogs,
    "comments": comments
}

with open('/Users/lakshyaahuja/.gemini/antigravity/playground/photonic-sagan/blogs.json', 'w') as f:
    json.dump(data, f, indent=4)

print("Exported DB to blogs.json")
con.close()
