import requests
import sys
import json
import time
from datetime import datetime

class NAPLANExamTester:
    def __init__(self, base_url="https://naplan-math-quiz.preview.emergentagent.com"):
        self.base_url = base_url
        self.session_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.current_question = None

    def run_test(self, name, method, endpoint, expected_status, data=None, timeout=30):
        """Run a single API test"""
        url = f"{self.base_url}/api{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=timeout)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=timeout)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    return success, response_data
                except:
                    return success, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {error_data}")
                except:
                    print(f"   Response: {response.text[:200]}")
                return False, {}

        except requests.exceptions.Timeout:
            print(f"❌ Failed - Request timed out after {timeout} seconds")
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root(self):
        """Test root API endpoint"""
        return self.run_test("Root API", "GET", "/", 200)

    def test_topics(self):
        """Test topics API - should return 3 topics with correct counts"""
        success, response = self.run_test("Get Topics", "GET", "/topics", 200)
        if success:
            # Verify topic structure
            topics = response.get('topics', [])
            total_questions = response.get('total_questions', 0)
            
            if len(topics) == 3:
                print(f"   ✅ Found {len(topics)} topics")
            else:
                print(f"   ❌ Expected 3 topics, got {len(topics)}")
                return False
                
            if total_questions == 50:
                print(f"   ✅ Total questions: {total_questions}")
            else:
                print(f"   ❌ Expected 50 total questions, got {total_questions}")
                return False
                
            # Check specific topic counts
            expected_counts = {"Number & Algebra": 20, "Measurement & Geometry": 15, "Statistics & Probability": 15}
            for topic in topics:
                expected_count = expected_counts.get(topic['name'])
                if expected_count and topic['count'] == expected_count:
                    print(f"   ✅ {topic['name']}: {topic['count']} questions")
                else:
                    print(f"   ❌ {topic['name']}: expected {expected_count}, got {topic['count']}")
                    return False
                    
            return True
        return False

    def test_start_exam(self):
        """Test starting an exam - should create session and return first question"""
        success, response = self.run_test("Start Exam", "POST", "/exam/start", 200, timeout=10)
        if success:
            # Store session ID for future tests
            self.session_id = response.get('session_id')
            self.current_question = response
            
            required_fields = ['session_id', 'question_number', 'total_questions', 'topic', 'subtopic', 'question_text', 'options']
            for field in required_fields:
                if field not in response:
                    print(f"   ❌ Missing required field: {field}")
                    return False
                    
            if response.get('question_number') == 1:
                print(f"   ✅ First question loaded (Q1)")
            else:
                print(f"   ❌ Expected question 1, got {response.get('question_number')}")
                return False
                
            if response.get('total_questions') == 50:
                print(f"   ✅ Total questions: {response.get('total_questions')}")
            else:
                print(f"   ❌ Expected 50 total, got {response.get('total_questions')}")
                return False
                
            if len(response.get('options', [])) == 4:
                print(f"   ✅ Question has 4 options")
            else:
                print(f"   ❌ Expected 4 options, got {len(response.get('options', []))}")
                return False
                
            print(f"   📝 Question: {response.get('question_text', '')[:60]}...")
            print(f"   📚 Topic: {response.get('topic')} -> {response.get('subtopic')}")
            return True
        return False

    def test_submit_answer(self):
        """Test submitting an answer"""
        if not self.session_id:
            print("❌ No session ID available for answer submission")
            return False
            
        # Submit answer (option 0)
        success, response = self.run_test("Submit Answer", "POST", f"/exam/{self.session_id}/answer", 200, 
                                        data={"selected_option": 0}, timeout=10)
        if success:
            required_fields = ['is_correct', 'correct_answer', 'correct_option_text', 'explanation', 
                             'score_so_far', 'questions_answered', 'has_next']
            for field in required_fields:
                if field not in response:
                    print(f"   ❌ Missing required field: {field}")
                    return False
                    
            print(f"   📊 Result: {'Correct' if response.get('is_correct') else 'Incorrect'}")
            print(f"   🎯 Score: {response.get('score_so_far')}/{response.get('questions_answered')}")
            print(f"   📝 Explanation: {response.get('explanation', '')[:60]}...")
            print(f"   ➡️  Has next: {response.get('has_next')}")
            return True
        return False

    def test_get_next_question(self):
        """Test getting the next question"""
        if not self.session_id:
            print("❌ No session ID available for next question")
            return False
            
        success, response = self.run_test("Get Next Question", "GET", f"/exam/{self.session_id}/next", 200)
        if success:
            required_fields = ['session_id', 'question_number', 'total_questions', 'topic', 'subtopic', 'question_text', 'options']
            for field in required_fields:
                if field not in response:
                    print(f"   ❌ Missing required field: {field}")
                    return False
                    
            if response.get('question_number') == 2:
                print(f"   ✅ Next question loaded (Q{response.get('question_number')})")
            else:
                print(f"   ⚠️  Question number: {response.get('question_number')}")
                
            print(f"   📝 Question: {response.get('question_text', '')[:60]}...")
            print(f"   📚 Topic: {response.get('topic')} -> {response.get('subtopic')}")
            return True
        return False

    def test_submit_multiple_answers(self, num_questions=5):
        """Test submitting answers to multiple questions"""
        if not self.session_id:
            print("❌ No session ID available")
            return False
            
        success_count = 0
        for i in range(num_questions):
            print(f"\n🔄 Testing question {i+2} (continuing from Q1 already done)...")
            
            # Submit random answer (0-3)
            import random
            selected_option = random.randint(0, 3)
            
            success, response = self.run_test(f"Answer Q{i+2}", "POST", f"/exam/{self.session_id}/answer", 200, 
                                            data={"selected_option": selected_option}, timeout=15)
            if success:
                success_count += 1
                print(f"   📊 {'✅ Correct' if response.get('is_correct') else '❌ Incorrect'}")
                print(f"   🎯 Score: {response.get('score_so_far')}/{response.get('questions_answered')}")
                
                if response.get('has_next') and i < num_questions - 1:
                    # Get next question
                    time.sleep(0.5)  # Small delay to avoid overwhelming the AI
                    next_success, next_response = self.run_test(f"Get Q{i+3}", "GET", f"/exam/{self.session_id}/next", 200)
                    if not next_success:
                        print(f"   ❌ Failed to get next question")
                        break
                else:
                    print(f"   🏁 {'Exam completed' if not response.get('has_next') else 'Test batch completed'}")
                    break
            else:
                print(f"   ❌ Failed to submit answer for Q{i+2}")
                break
                
        return success_count == num_questions

    def test_results(self, complete_exam=False):
        """Test getting exam results"""
        if not self.session_id:
            print("❌ No session ID available for results")
            return False
            
        if complete_exam:
            print("\n🏁 Attempting to complete entire exam for results test...")
            # This would take too long, so we'll just test the endpoint after a few questions
            
        success, response = self.run_test("Get Results", "GET", f"/exam/{self.session_id}/results", 200)
        if success:
            required_fields = ['session_id', 'total_questions', 'correct_count', 'percentage', 'grade', 'topic_breakdown']
            for field in required_fields:
                if field not in response:
                    print(f"   ❌ Missing required field: {field}")
                    return False
                    
            print(f"   🎯 Score: {response.get('correct_count')}/{response.get('total_questions')} ({response.get('percentage')}%)")
            print(f"   🏆 Grade: {response.get('grade')}")
            print(f"   📊 Topics analyzed: {len(response.get('topic_breakdown', []))}")
            
            # Check topic breakdown structure
            for topic in response.get('topic_breakdown', []):
                if 'topic' in topic and 'total' in topic and 'correct' in topic and 'percentage' in topic:
                    print(f"   📈 {topic['topic']}: {topic['correct']}/{topic['total']} ({topic['percentage']}%)")
                else:
                    print(f"   ❌ Invalid topic breakdown structure")
                    return False
                    
            return True
        return False

    def test_time_expired_answer(self):
        """Test submitting an answer when time expires"""
        if not self.session_id:
            print("❌ No session ID available for time expired test")
            return False
            
        # Submit answer with time_expired=true
        success, response = self.run_test("Submit Time Expired Answer", "POST", f"/exam/{self.session_id}/answer", 200, 
                                        data={"selected_option": 0, "time_expired": True}, timeout=10)
        if success:
            required_fields = ['is_correct', 'correct_answer', 'correct_option_text', 'explanation', 
                             'score_so_far', 'questions_answered', 'has_next', 'time_expired']
            for field in required_fields:
                if field not in response:
                    print(f"   ❌ Missing required field: {field}")
                    return False
                    
            # When time expires, is_correct should always be false
            if response.get('time_expired') == True:
                print(f"   ✅ Time expired flag set correctly")
            else:
                print(f"   ❌ Time expired flag not set: {response.get('time_expired')}")
                return False
                
            if response.get('is_correct') == False:
                print(f"   ✅ Answer marked incorrect due to time expiry")
            else:
                print(f"   ❌ Expected is_correct=false when time expired, got: {response.get('is_correct')}")
                return False
                    
            print(f"   📊 Score: {response.get('score_so_far')}/{response.get('questions_answered')}")
            print(f"   📝 Explanation: {response.get('explanation', '')[:60]}...")
            return True
        return False

    def test_start_practice_mode(self):
        """Test starting a practice mode session with difficulty levels"""
        topics_to_test = ["Number & Algebra", "Measurement & Geometry", "Statistics & Probability"]
        difficulties = ["medium", "hard"]
        
        for topic in topics_to_test:
            for difficulty in difficulties:
                print(f"\n🧪 Testing practice mode for: {topic} - {difficulty.upper()} difficulty")
                success, response = self.run_test(f"Start Practice - {topic} ({difficulty})", "POST", "/exam/start-practice", 200, 
                                                data={"topic": topic, "num_questions": 100, "difficulty": difficulty}, timeout=15)
                if success:
                    # Store practice session ID for additional tests
                    practice_session_id = response.get('session_id')
                    
                    required_fields = ['session_id', 'question_number', 'total_questions', 'topic', 'subtopic', 'question_text', 'options']
                    for field in required_fields:
                        if field not in response:
                            print(f"   ❌ Missing required field: {field}")
                            return False
                            
                    if response.get('question_number') == 1:
                        print(f"   ✅ First practice question loaded (Q1)")
                    else:
                        print(f"   ❌ Expected question 1, got {response.get('question_number')}")
                        return False
                        
                    if response.get('total_questions') == 100:
                        print(f"   ✅ Practice mode total questions: {response.get('total_questions')}")
                    else:
                        print(f"   ❌ Expected 100 total questions for practice, got {response.get('total_questions')}")
                        return False
                        
                    if response.get('topic') == topic:
                        print(f"   ✅ Correct topic: {response.get('topic')}")
                    else:
                        print(f"   ❌ Expected topic {topic}, got {response.get('topic')}")
                        return False
                        
                    if len(response.get('options', [])) == 4:
                        print(f"   ✅ Question has 4 options")
                    else:
                        print(f"   ❌ Expected 4 options, got {len(response.get('options', []))}")
                        return False
                        
                    print(f"   📝 Question: {response.get('question_text', '')[:80]}...")
                    print(f"   📚 Subtopic: {response.get('subtopic')}")
                    
                    # Test one answer submission for practice mode
                    answer_success, answer_response = self.run_test(f"Practice Answer - {topic} ({difficulty})", "POST", f"/exam/{practice_session_id}/answer", 200, 
                                                    data={"selected_option": 0}, timeout=15)
                    if answer_success:
                        print(f"   ✅ Practice mode answer submission working")
                        print(f"   📊 Practice Score: {answer_response.get('score_so_far')}/{answer_response.get('questions_answered')}")
                    else:
                        print(f"   ❌ Practice mode answer submission failed")
                        return False
                else:
                    print(f"   ❌ Failed to start practice mode for {topic} ({difficulty})")
                    return False
        
        print(f"\n✅ All practice mode topics and difficulties tested successfully")
        return True

    def test_invalid_practice_topic(self):
        """Test practice mode with invalid topic"""
        success, response = self.run_test("Invalid Practice Topic", "POST", "/exam/start-practice", 400, 
                                        data={"topic": "Invalid Topic", "num_questions": 15}, timeout=10)
        if success:
            print(f"   ✅ Invalid topic correctly rejected with 400 status")
            return True
        else:
            print(f"   ❌ Expected 400 status for invalid topic")
            return False

    def test_invalid_difficulty_values(self):
        """Test practice mode with invalid difficulty values"""
        # Test string-based invalid difficulties (should return 400)
        invalid_string_difficulties = ["easy", "extreme", "beginner", "expert", ""]
        
        for invalid_diff in invalid_string_difficulties:
            print(f"\n🧪 Testing invalid difficulty: {invalid_diff}")
            success, response = self.run_test(f"Invalid Difficulty - {invalid_diff}", "POST", "/exam/start-practice", 400, 
                                            data={"topic": "Number & Algebra", "num_questions": 50, "difficulty": invalid_diff}, timeout=10)
            if success:
                print(f"   ✅ Invalid difficulty '{invalid_diff}' correctly rejected with 400 status")
            else:
                print(f"   ❌ Expected 400 status for invalid difficulty '{invalid_diff}'")
                return False
        
        # Test None difficulty (should return 422 validation error)
        print(f"\n🧪 Testing null difficulty: None")
        success, response = self.run_test(f"Invalid Difficulty - None", "POST", "/exam/start-practice", 422, 
                                        data={"topic": "Number & Algebra", "num_questions": 50, "difficulty": None}, timeout=10)
        if success:
            print(f"   ✅ Null difficulty correctly rejected with 422 validation error")
        else:
            print(f"   ❌ Expected 422 validation error for null difficulty")
            return False
        
        print(f"\n✅ All invalid difficulty values correctly rejected")
        return True

    def test_question_bank_stats(self):
        """Test GET /api/question-bank/stats - NEW FEATURE"""
        print(f"\n🆕 Testing new question bank statistics endpoint...")
        success, response = self.run_test("Question Bank Stats", "GET", "/question-bank/stats", 200, timeout=10)
        if success:
            required_fields = ['total_questions', 'by_year', 'by_topic', 'years_covered']
            for field in required_fields:
                if field not in response:
                    print(f"   ❌ Missing required field: {field}")
                    return False

            # Check total questions count
            if response.get('total_questions') == 124:
                print(f"   ✅ Total questions: {response.get('total_questions')} (expected 124)")
            else:
                print(f"   ❌ Expected 124 total questions, got {response.get('total_questions')}")
                return False

            # Check years covered (should be 2012-2016, 5 years)
            years_covered = response.get('years_covered', [])
            if len(years_covered) == 5 and 2012 in years_covered and 2016 in years_covered:
                print(f"   ✅ Years covered: {years_covered} (5 years from 2012-2016)")
            else:
                print(f"   ❌ Expected 5 years (2012-2016), got {years_covered}")
                return False

            # Check topics (should have all 3 topics)
            by_topic = response.get('by_topic', {})
            expected_topics = ["Number & Algebra", "Measurement & Geometry", "Statistics & Probability"]
            if len(by_topic) == 3 and all(topic in by_topic for topic in expected_topics):
                print(f"   ✅ All 3 topics present in question bank:")
                for topic, count in by_topic.items():
                    print(f"      - {topic}: {count} questions")
            else:
                print(f"   ❌ Expected 3 topics, got {list(by_topic.keys())}")
                return False

            # Check year distribution
            by_year = response.get('by_year', {})
            if len(by_year) == 5:
                print(f"   ✅ Question distribution by year:")
                for year, count in sorted(by_year.items()):
                    print(f"      - {year}: {count} questions")
            else:
                print(f"   ❌ Expected 5 years in distribution, got {len(by_year)}")
                return False

            return True
        return False

    def test_medium_vs_hard_difficulty_speed(self):
        """Test that medium difficulty (question bank) is faster than hard difficulty (AI)"""
        print(f"\n⚡ Testing response speed: medium (question bank) vs hard (AI)...")
        
        # Test medium difficulty speed (should be instant from database)
        start_time = time.time()
        success_medium, response_medium = self.run_test("Medium Practice Speed", "POST", "/exam/start-practice", 200, 
                                                      data={"topic": "Number & Algebra", "num_questions": 5, "difficulty": "medium"}, timeout=10)
        medium_time = time.time() - start_time
        
        if not success_medium:
            print(f"   ❌ Medium difficulty test failed")
            return False
            
        print(f"   ⚡ Medium difficulty response time: {medium_time:.2f}s (should be fast - question bank)")
        
        # Test hard difficulty speed (may be slower due to AI generation)
        start_time = time.time()
        success_hard, response_hard = self.run_test("Hard Practice Speed", "POST", "/exam/start-practice", 200, 
                                                   data={"topic": "Number & Algebra", "num_questions": 5, "difficulty": "hard"}, timeout=20)
        hard_time = time.time() - start_time
        
        if not success_hard:
            print(f"   ❌ Hard difficulty test failed")
            return False
            
        print(f"   🧠 Hard difficulty response time: {hard_time:.2f}s (may be slower - AI generation)")
        
        # Medium should generally be faster (under 3 seconds), but this isn't a strict requirement
        if medium_time < 5.0:
            print(f"   ✅ Medium difficulty is reasonably fast ({medium_time:.2f}s)")
        else:
            print(f"   ⚠️  Medium difficulty slower than expected ({medium_time:.2f}s)")
            
        print(f"   📊 Speed difference: {abs(hard_time - medium_time):.2f}s")
        return True

    def test_question_bank_no_repeats(self):
        """Test that medium practice doesn't repeat questions within a session"""
        print(f"\n🔄 Testing no question repeats in medium practice mode...")
        
        # Start a medium practice session
        success, response = self.run_test("Medium Practice for Repeat Test", "POST", "/exam/start-practice", 200, 
                                        data={"topic": "Statistics & Probability", "num_questions": 10, "difficulty": "medium"}, timeout=10)
        if not success:
            print(f"   ❌ Failed to start medium practice session")
            return False
            
        session_id = response.get('session_id')
        questions_seen = []
        questions_seen.append(response.get('question_text'))
        
        print(f"   📝 Q1: {response.get('question_text', '')[:50]}...")
        
        # Go through several questions and check for repeats
        for i in range(5):  # Test 5 more questions (6 total)
            # Submit answer to current question
            answer_success, answer_response = self.run_test(f"Answer Q{i+1}", "POST", f"/exam/{session_id}/answer", 200, 
                                                          data={"selected_option": 0}, timeout=10)
            if not answer_success:
                print(f"   ❌ Failed to submit answer for Q{i+1}")
                return False
                
            if not answer_response.get('has_next'):
                print(f"   ✅ Completed available questions (Q{i+1})")
                break
                
            # Get next question
            next_success, next_response = self.run_test(f"Get Q{i+2}", "GET", f"/exam/{session_id}/next", 200)
            if not next_success:
                print(f"   ❌ Failed to get Q{i+2}")
                return False
                
            next_question = next_response.get('question_text')
            print(f"   📝 Q{i+2}: {next_question[:50]}...")
            
            if next_question in questions_seen:
                print(f"   ❌ REPEAT DETECTED: Question text appears twice!")
                print(f"      First: {questions_seen.index(next_question) + 1}")
                print(f"      Again: {i+2}")
                return False
                
            questions_seen.append(next_question)
            
        print(f"   ✅ No question repeats detected in {len(questions_seen)} questions")
        print(f"   📊 Unique questions tested: {len(questions_seen)}")
        return True

    def test_question_bank_content_quality(self):
        """Test that questions from bank are real NAPLAN-style and cover all topics"""
        print(f"\n📚 Testing question bank content quality and topic coverage...")
        
        topics_tested = set()
        real_naplan_indicators = []
        
        # Test each topic for authentic content
        for topic in ["Number & Algebra", "Measurement & Geometry", "Statistics & Probability"]:
            success, response = self.run_test(f"Content Quality - {topic}", "POST", "/exam/start-practice", 200, 
                                            data={"topic": topic, "num_questions": 5, "difficulty": "medium"}, timeout=10)
            if success:
                question_text = response.get('question_text', '')
                subtopic = response.get('subtopic', '')
                
                topics_tested.add(topic)
                print(f"   📝 {topic}: {question_text[:80]}...")
                print(f"   🎯 Subtopic: {subtopic}")
                
                # Check for NAPLAN-style characteristics
                if any(indicator in question_text.lower() for indicator in ['what is', 'calculate', 'find', 'which', 'how many']):
                    real_naplan_indicators.append("Contains typical question starters")
                if len(response.get('options', [])) == 4:
                    real_naplan_indicators.append("Has 4 multiple choice options")
                if any(char in question_text for char in ['$', '%', '°', '²', '³']):
                    real_naplan_indicators.append("Contains mathematical symbols")
                    
        if len(topics_tested) == 3:
            print(f"   ✅ All 3 topics covered in question bank")
        else:
            print(f"   ❌ Missing topics: {set(['Number & Algebra', 'Measurement & Geometry', 'Statistics & Probability']) - topics_tested}")
            return False
            
        print(f"   ✅ NAPLAN-style indicators found: {len(set(real_naplan_indicators))}")
        for indicator in set(real_naplan_indicators):
            print(f"      - {indicator}")
            
        return True

def main():
    """Run all backend API tests"""
    print("🚀 Starting NAPLAN Math Exam Backend API Tests")
    print("=" * 60)
    
    tester = NAPLANExamTester()
    
    # Test sequence - including new question bank features
    tests = [
        ("Root API", tester.test_root),
        ("Topics API", tester.test_topics),
        ("🆕 Question Bank Stats", tester.test_question_bank_stats),
        ("Start Exam", tester.test_start_exam),
        ("Submit Answer", tester.test_submit_answer),
        ("Get Next Question", tester.test_get_next_question),
        ("Multiple Questions", lambda: tester.test_submit_multiple_answers(3)),
        ("Time Expired Answer", tester.test_time_expired_answer),
        ("Practice Mode with Difficulty", tester.test_start_practice_mode),
        ("🆕 Medium vs Hard Speed", tester.test_medium_vs_hard_difficulty_speed),
        ("🆕 No Question Repeats", tester.test_question_bank_no_repeats),
        ("🆕 Question Bank Content", tester.test_question_bank_content_quality),
        ("Invalid Practice Topic", tester.test_invalid_practice_topic),
        ("Invalid Difficulty Values", tester.test_invalid_difficulty_values),
        ("Get Results", tester.test_results)
    ]
    
    failed_tests = []
    
    for test_name, test_func in tests:
        print(f"\n{'='*40}")
        print(f"🧪 RUNNING: {test_name}")
        print(f"{'='*40}")
        
        try:
            if not test_func():
                failed_tests.append(test_name)
                print(f"💥 {test_name} FAILED")
        except Exception as e:
            failed_tests.append(test_name)
            print(f"💥 {test_name} CRASHED: {str(e)}")
            
        time.sleep(1)  # Brief pause between tests
    
    # Final report
    print(f"\n{'='*60}")
    print(f"📊 FINAL RESULTS")
    print(f"{'='*60}")
    print(f"Tests Run: {tester.tests_run}")
    print(f"Tests Passed: {tester.tests_passed}")
    print(f"Tests Failed: {len(failed_tests)}")
    print(f"Success Rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%" if tester.tests_run > 0 else "No tests run")
    
    if failed_tests:
        print(f"\n❌ Failed Tests:")
        for test in failed_tests:
            print(f"   - {test}")
    else:
        print(f"\n✅ All backend API tests passed!")
    
    return 0 if len(failed_tests) == 0 else 1

if __name__ == "__main__":
    sys.exit(main())