private SecretKey creerCle(byte[] sel) throws GeneralSecurityException {
    SecretKeyFactory fabrique = SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256");
    PBEKeySpec spec = new PBEKeySpec(motDePasse.toCharArray(), sel, ITERATIONS, TAILLE_CLE);
    try {
        byte[] octetsCle = fabrique.generateSecret(spec).getEncoded();
        return new SecretKeySpec(octetsCle, "AES");
    } finally {
        spec.clearPassword();
    }
}
