import json
import os


def load_json(filepath):
    """Load and return JSON data from a file. Returns [] if file is missing or invalid."""
    if not os.path.exists(filepath):
        return []
    with open(filepath, 'r') as f:
        try:
            return json.load(f)
        except json.JSONDecodeError:
            return []


def save_json(filepath, data):
    """Save data as JSON to a file."""
    with open(filepath, 'w') as f:
        json.dump(data, f, indent=4)


def find_by_id(items, item_id):
    """Find the first item in a list where item['id'] == item_id."""
    return next((item for item in items if item.get('id') == item_id), None)
