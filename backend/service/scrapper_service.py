import json
import re
import requests
from bs4 import BeautifulSoup

def parse_flashscore_html(html_content):
    soup = BeautifulSoup(html_content, 'html.parser')
    score_data = soup.find('div', {'id': 'score-data'})
    
    matches = []
    current_competition = None
    
    for element in score_data.children:
        # Check if it's a competition header
        if element.name == 'h4':
            competition_text = element.get_text(strip=True)
            # Remove "Classificações" text if present
            competition_text = re.sub(r'\s*Classificações\s*$', '', competition_text)
            current_competition = competition_text
        
        # Check if it's a match entry
        elif element.name == 'span' and element.find_next_sibling(string=True):
            # Get the time element
            time_span = element
            time_text = time_span.get_text(strip=True)
            
            # Get the match text (team1 vs team2)
            match_text = time_span.next_sibling.strip()
            
            # Get the score/link element
            score_link = time_span.find_next_sibling('a', {'class': re.compile(r'sched|live|fin')})
            if score_link:
                score_text = score_link.get_text(strip=True)
                if 'sched' in score_link.get('class', []):
                    status = 'scheduled'
                elif 'live' in score_link.get('class', []):
                    status = 'live'
                elif 'fin' in score_link.get('class', []):
                    status = 'finished'
                else:
                    status = 'unknown'
                
                # Extract match details
                match_data = {
                    'competition': current_competition,
                    'time': time_text,
                    'match': match_text,
                    'score': score_text,
                    'status': status,
                    'link': "https://m.flashscore.pt" + score_link.get('href') if score_link.get('href') else None
                }
                
                matches.append(match_data)
    
    return matches

def save_to_json(matches, filename):
    with open(filename, 'w', encoding='utf-8') as f:
        json.dump(matches, f, ensure_ascii=False, indent=2)

def get_flashscore_page():
    url = "https://m.flashscore.pt/"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                      "AppleWebKit/537.36 (KHTML, like Gecko) "
                      "Chrome/117.0.0.0 Safari/537.36"
    }
    response = requests.get(url, headers=headers)
    response.raise_for_status()
    return response.text

if __name__ == "__main__":
    html_content = get_flashscore_page()
    matches = parse_flashscore_html(html_content)
    save_to_json(matches, 'football_matches.json')
    print(f"Extracted {len(matches)} matches and saved to football_matches.json")
