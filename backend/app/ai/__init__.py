"""AI features. Safety rules that hold everywhere in this package:

1. AI never decides anything medical. Red flags come from the doctor's rules; answers to a
   parent's question come from the doctor's approved list first; medicines need the
   doctor's approval.
2. Whatever AI reads from a parent is shown back to the parent to confirm before it is saved.
3. Names, phone numbers and ID numbers are removed before text is sent to an AI service.
4. Optional general information (neuro_care.py, off unless NEURO_CARE_URL is set) is the one
   place AI-written text reaches a parent. It is only asked when no approved answer matches,
   it answers only from CDC, NHS and NINDS pages with their sources, it is labelled as not
   the doctor's answer, and the question still goes to the doctor.
"""
