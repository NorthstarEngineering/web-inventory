package edu.svv;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class RunLengthCodecTest {

    @Test
    void encode_null_throwsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class, () -> RunLengthCodec.encode(null));
    }

    @Test
    void encode_empty_returnsEmpty() {
        assertEquals("", RunLengthCodec.encode(""));
    }

    @Test
    void encode_singleAndMultipleRuns_encodesCorrectly() {
        assertEquals("a", RunLengthCodec.encode("a"));
        assertEquals("a3bc2", RunLengthCodec.encode("aaabcc"));
        assertEquals("abc", RunLengthCodec.encode("abc"));
    }

    @Test
    void encode_twoCharacterRun_encodesMinimumExplicitCount() {
        assertEquals("a2", RunLengthCodec.encode("aa"));
    }

    @Test
    void encode_alternatingSingleAndRepeatedRuns_preservesEveryRun() {
        assertEquals("a2bc3de3f2g", RunLengthCodec.encode("aabcccdeeeffg"));
    }

    @Test
    void encode_containsDigit_throwsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class, () -> RunLengthCodec.encode("a1b"));
        assertThrows(IllegalArgumentException.class, () -> RunLengthCodec.encode("3"));
    }

    @Test
    void decode_null_throwsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class, () -> RunLengthCodec.decode(null));
    }

    @Test
    void decode_empty_returnsEmpty() {
        assertEquals("", RunLengthCodec.decode(""));
    }

    @Test
    void decode_leadingDigit_rejectedByLoopGuard() {
        IllegalArgumentException error = assertThrows(
                IllegalArgumentException.class,
                () -> RunLengthCodec.decode("3a")
        );
        assertEquals("Unexpected digit at index 0", error.getMessage());
    }

    @Test
    void decode_countBelow2_throwsIllegalArgumentException() {
        assertThrows(IllegalArgumentException.class, () -> RunLengthCodec.decode("a1"));
        assertThrows(IllegalArgumentException.class, () -> RunLengthCodec.decode("a0"));
        assertThrows(IllegalArgumentException.class, () -> RunLengthCodec.decode("a1b"));
    }

    @Test
    void decode_countAtAndAboveMax_boundary() {
        String maxEncoded = "a1000000";
        String decoded = RunLengthCodec.decode(maxEncoded);
        assertEquals(1_000_000, decoded.length());
        assertThrows(IllegalArgumentException.class, () -> RunLengthCodec.decode("a1000001"));
    }

    @Test
    void decode_multipleDigitCounts_thenLiteral_decodesEachOuterIteration() {
        assertEquals("abbbbbbbbbbbbz", RunLengthCodec.decode("ab12z"));
        assertEquals("xyyyq", RunLengthCodec.decode("xy3q"));
    }

    @Test
    void decode_minimumExplicitCount_thenLiteral_decodesBothSegments() {
        assertEquals("aab", RunLengthCodec.decode("a2b"));
    }

    @Test
    void decode_countRunAtEnd_andAfterLiteral_decodesRun() {
        assertEquals("aa", RunLengthCodec.decode("a2"));
        assertEquals("abb", RunLengthCodec.decode("ab2"));
    }

    @Test
    void roundTrip_validInputs_preservesOriginal() {
        String[] samples = {"", "x", "aaabcc", "wwwwaaadexxxxxxywww", "abccba"};
        for (String s : samples) {
            assertEquals(s, RunLengthCodec.decode(RunLengthCodec.encode(s)));
        }
    }
}
