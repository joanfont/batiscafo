import random
import re

from batiscafo.config import config


class LyricExtractor:

    def __init__(self, max_lines_per_paragraph: int=None):
        self.max_lines_per_paragraph = max_lines_per_paragraph or config.EXCERPT_MAX_LINES_PER_PARAGRAPH

    def execute(self, lyrics: str) -> str:
        lyric_paragraphs = lyrics.split("\n\n")

        candidate_paragraph = random.choice(lyric_paragraphs)
        lines = candidate_paragraph.split("\n")

        candidate_line = random.choice(lines)
        return self._clean_line(candidate_line)

    def _clean_line(self, line: str) -> str:
        cleaned_line = re.sub(r'^\W+|\W+$', '', line)
        return cleaned_line.capitalize()