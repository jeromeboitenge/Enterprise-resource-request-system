import { expect, test, describe } from '@jest/globals'
import { comparePassword, generateOTP, hashPassword } from '../src/utils/Security'

describe('security ', () => {
    test('hashing password returns string', async () => {
        const password = 'Boitenge12!'
        const hashedPassword = hashPassword(password)
        expect(typeof (hashedPassword)).toBe('string')
        expect(hashedPassword.length).toBe(60)
        expect(hashPassword).not.toBe(password)
    })
    test('hashing same passwords returns string', async () => {
        const password = "boitenge12"
        const hash1 = hashPassword(password)
        const hash2 = hashPassword(password)
        expect(hash1).not.toBe(hash2)
    })
})
describe('comparePasswords', () => {
    test('compare password', async () => {
        const password = 'booitenge';
        const hashed = hashPassword(password)
        const result = await comparePassword(password, hashed)
        expect(result).toBe(true)
    })
    test('returns false for different password', async () => {
        const password = 'Password'
        const wrongPassword = 'Passward'
        const hashed = hashPassword(password)
        const result = await comparePassword(wrongPassword, hashed)
        expect(result).toBe(false)
    })
    test('should be awaited properly (regression test for login bug)', async () => {
        const password = 'TestPassword123!';
        const hashed = hashPassword(password);

        const result = await comparePassword('wrong', hashed);

        expect(result).toBe(false);
        expect(typeof result).toBe('boolean');
    });

})
describe('testing otp generated', () => {
    test('otp digits generated', () => {
        expect(generateOTP()).toHaveLength(6)

    })
})