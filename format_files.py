import os
import re

def format_part5_content(content):
    """Format Part 5 content - each question separated by one empty line"""
    lines = content.split('\n')
    formatted_lines = []
    prev_was_empty = False
    
    for line in lines:
        stripped = line.strip()
        
        # Skip multiple consecutive empty lines
        if not stripped:
            if not prev_was_empty:
                formatted_lines.append('')
                prev_was_empty = True
            continue
        
        # Check if this is a new question (starts with number like "101.")
        if re.match(r'^\d+\.\s*\([A-D]\)', stripped):
            # Add empty line before new question if previous line wasn't empty
            if formatted_lines and formatted_lines[-1] != '':
                formatted_lines.append('')
        
        formatted_lines.append(line.rstrip())
        prev_was_empty = False
    
    # Remove trailing empty lines
    while formatted_lines and formatted_lines[-1] == '':
        formatted_lines.pop()
    
    return '\n'.join(formatted_lines)

def format_part6_content(content):
    """Format Part 6 content - sections separated by two empty lines"""
    lines = content.split('\n')
    formatted_lines = []
    prev_was_empty = False
    empty_count = 0
    
    for line in lines:
        stripped = line.strip()
        
        # Handle empty lines
        if not stripped:
            if not prev_was_empty:
                formatted_lines.append('')
                prev_was_empty = True
                empty_count = 1
            elif empty_count < 2:
                formatted_lines.append('')
                empty_count += 1
            continue
        
        # Check if this is a new section (PHẦN)
        if re.match(r'^PHẦN', stripped):
            # Add two empty lines before new section
            if formatted_lines:
                while len(formatted_lines) >= 1 and formatted_lines[-1] == '':
                    formatted_lines.pop()
                formatted_lines.append('')
                formatted_lines.append('')
        
        formatted_lines.append(line.rstrip())
        prev_was_empty = False
        empty_count = 0
    
    # Remove trailing empty lines
    while formatted_lines and formatted_lines[-1] == '':
        formatted_lines.pop()
    
    return '\n'.join(formatted_lines)

def format_part7_content(content):
    """Format Part 7 content - question groups separated by two empty lines"""
    lines = content.split('\n')
    formatted_lines = []
    prev_was_empty = False
    empty_count = 0
    
    for line in lines:
        stripped = line.strip()
        
        # Handle empty lines
        if not stripped:
            if not prev_was_empty:
                formatted_lines.append('')
                prev_was_empty = True
                empty_count = 1
            elif empty_count < 2:
                formatted_lines.append('')
                empty_count += 1
            continue
        
        # Check if this is a new question group
        is_new_group = (
            re.match(r'^Câu hỏi \d+-\d+', stripped) or
            re.match(r'^📄 Câu \d+', stripped) or
            re.match(r'^📱 Câu \d+', stripped) or
            re.match(r'^🔍 Câu \d+', stripped)
        )
        
        if is_new_group and formatted_lines:
            # Add two empty lines before new question group
            while len(formatted_lines) >= 1 and formatted_lines[-1] == '':
                formatted_lines.pop()
            formatted_lines.append('')
            formatted_lines.append('')
        
        formatted_lines.append(line.rstrip())
        prev_was_empty = False
        empty_count = 0
    
    # Remove trailing empty lines
    while formatted_lines and formatted_lines[-1] == '':
        formatted_lines.pop()
    
    return '\n'.join(formatted_lines)

def format_file(filepath):
    """Format a single file based on its part number"""
    print(f"Processing: {filepath}")
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    filename = os.path.basename(filepath)
    
    if filename.startswith('Part 5'):
        formatted = format_part5_content(content)
    elif filename.startswith('Part 6'):
        formatted = format_part6_content(content)
    elif filename.startswith('Part 7'):
        formatted = format_part7_content(content)
    else:
        print(f"  Skipped: Unknown part type")
        return
    
    # Write back
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(formatted)
    
    print(f"  ✓ Formatted successfully")

def main():
    folder = r"d:\dichphanreading\dichreading\public\luudichtoeic"
    
    # Get all txt files
    txt_files = [
        os.path.join(folder, f) 
        for f in os.listdir(folder) 
        if f.endswith('.txt')
    ]
    
    print(f"Found {len(txt_files)} files to format\n")
    
    for filepath in sorted(txt_files):
        format_file(filepath)
    
    print(f"\n✓ All files formatted successfully!")

if __name__ == "__main__":
    main()
